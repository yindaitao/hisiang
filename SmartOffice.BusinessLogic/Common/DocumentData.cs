using MagicBox.Core;
using System;
using System.Linq;
using MagicBox.Models;
using MagicBox.Common.WebApi;
using System.IO;
using Newtonsoft.Json;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using System.Collections.Generic;
using System.Data;
using SmartOffice.BusinessLogic;

namespace MagicBox.BusinessLogic
{
    public abstract class DocumentData<IDI> : ObjectSearch<IDI>
        where IDI : IBusinessObjectBase, new()
    {

        /// <summary>
        /// 获取对象的最大单据号
        /// </summary>
        /// <returns></returns>
        public int GetMaxDocEntry()
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "ObjectCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ((new IDI()) as IField).ObjectType;
                var result = parser.Search<IBusinessObject>(cri);
                if (result.ResultFlag == false)
                {
                    throw (new Exception(result.ResultMessage));
                }

                var obj = result.BusinessObjects.FirstOrDefault();
                int? autoKey = -1;
                if (obj != null)
                    autoKey = obj.AutoKey;
                return (int)autoKey;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }


        public delegate string ApproveContentDelegate(IDI Entity);

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ApproveingSave(IDI Entity, int currentUserId, ApproveContentDelegate ac,string ref1,string payment)
        {
            var parser = new BusinessObjectParser();
            var content = ac(Entity);
            try
            {
                parser.BeginTransaction();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "BusinessOrderNo";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = (Entity as IDocument).DocEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Canceled";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "N";
                var result = parser.Search<MagicBox.Models.IApprovalNote>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                foreach (var an in result.BusinessObjects)
                {
                    an.RequestContent = content;
                    an.ref1 = ref1; //审批中保存，报销金额更新
                    an.PayAmount = payment;//审批中保存，需支付金额更新
                    var anSaveResult = parser.Save<IApprovalNote>(an);
                    if (anSaveResult.ResultFlag == false) throw new Exception(anSaveResult.ResultMessage);
                }
                var saveResult = base.Save(Entity, currentUserId);
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return saveResult;
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

        /// <summary>
        /// 导出Excel
        /// </summary>
        /// <param name="request"></param>
        /// <param name="CurrentUserId"></param>
        /// <param name="Organization"></param>
        /// <returns></returns>
        public MemoryStream DownLoad(WebApiRequest request, int CurrentUserId, string Organization = null)
        {
            try
            {
                //把JSON字符串转换成报表参数
                var paramExtra = JsonConvert.DeserializeObject<RequestExtraEntity>(request.Parameter.ToString());
                var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                cri.PageIndex = 1;
                cri.RowsPerPage = 10000;
                //数据
                var parser = new BusinessObjectParser();
                var ret = parser.Search<IDI>(cri);
                if (!ret.ResultFlag)
                {
                    throw new Exception("异常:" + ret.ResultMessage.ToString());
                }
                if (ret.BusinessObjects == null || ret.BusinessObjects.Count <= 0)
                {
                    throw new Exception("数据异常:查无数据");
                }
                //var jsonStr = ret.BusinessObjects.ToJson();
                var table = ListExtensions.ToDataTable<IDI>(ret.BusinessObjects.ToList()); //JsonHelper.JsonToDataTable(jsonStr);

                #region 重新替换表头
                var nTable = new DataTable();
                /*第一步：创建表头*/
                foreach (var itemPCol in paramExtra.ExtraParamter)
                {
                    nTable.Columns.Add(new DataColumn() { ColumnName = itemPCol.Name });
                }
                foreach (DataRow item in table.Rows)
                {
                    var nDatarow = nTable.NewRow();
                    foreach (DataColumn itemCol in table.Columns)
                    {
                        foreach (var itemPCol in paramExtra.ExtraParamter)
                        {
                            if (itemCol.ColumnName == itemPCol.Code)
                            {
                                nDatarow[itemPCol.Name] = item[itemCol.ColumnName];
                            }
                        }
                    }
                    nTable.Rows.Add(nDatarow);
                }
                #endregion

                MemoryStream stream = stream = MagicBox.Common.Export.Excel.ExportToStream(nTable);
                return stream;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
    public class RequestExtraEntity : UICriteria
    {
        public IList<ExportColumns> ExtraParamter { get; set; }
    }

    public class ExportColumns
    {
        public string Code { get; set; }
        public string Name { get; set; }
        public string emType { get; set; }
        public string emName { get; set; }
    }
}
