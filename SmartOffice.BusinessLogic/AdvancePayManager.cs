using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.BusinessLogic.Common;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 预支费用管理
    /// </summary>
    public class AdvancePayManager : DocumentData<AdvancePay>
    {
        public IList<IV_CheckUserInfoForDividing> GetFullUserInfo(string fullfilename)
        {
            int IsOk = 1;//导入状态

            string IsXls = System.IO.Path.GetExtension(fullfilename).ToString().ToLower();//System.IO.Path.GetExtension获得文件的扩展名
            if (IsXls != ".xls" && IsXls != ".xlsx")
            {
                IsOk = 0;
            }
            else
            {
                try
                {
                    IList<IV_CheckUserInfoForDividing> list = new List<IV_CheckUserInfoForDividing>();
                    DataTable dt = ImportExcel.ExcelToDataTable("Sheet1", fullfilename);
                    var Cri = new Criteria();
                    var con = Cri.Conditions.New();
                    var parser = new BusinessObjectParser();
                    int i = 0;
                    foreach (DataRow item in dt.Rows)
                    {
                        con.FieldName = "UserName";
                        con.ConditionValue = item[0].ToString();
                        con.Operation = emOperateSymbol.EQUAL;
                        var result = parser.Search<V_CheckUserInfoForDividing>(Cri);
                        if (!result.ResultFlag)
                        {
                            throw new Exception("错误:" + result.ResultMessage);
                        }

                        if (result.BusinessObjects.Count <= 0)
                        {
                            throw new Exception("第" + (i + 1) + "行，" + item[0] + "查无此人信息,请核对后重试");
                        }
                        Regex x = new Regex(@"^-?\d+\.\d+$", RegexOptions.IgnoreCase | RegexOptions.Compiled);

                        if (!new Regex(@"^([\+ \-]?(([1-9]\d*)|(0)))([.]\d{2})?$").IsMatch(item[1].ToString()))//是浮点数
                        {
                            throw new Exception("第" + (i + 1) + "行，" + item[1] + "金额格式错误");
                        }
                        list.Add(new V_CheckUserInfoForDividing()
                        {
                            companycode = result.BusinessObjects.FirstOrDefault().companycode,
                            companyname = result.BusinessObjects.FirstOrDefault().companyname,
                            OrganizationCode = result.BusinessObjects.FirstOrDefault().OrganizationCode,
                            Name = result.BusinessObjects.FirstOrDefault().Name,
                            UserId = result.BusinessObjects.FirstOrDefault().UserId,
                            UserName = result.BusinessObjects.FirstOrDefault().UserName,
                            count = Convert.ToInt32(item[2].ToString()).ToString(),
                            dtime = result.BusinessObjects.FirstOrDefault().dtime,
                            Amount = Convert.ToDecimal(item[1].ToString())
                        });
                        i++;
                    }
                    return list;
                }
                catch (Exception ex)
                {
                    throw new Exception("异常:" + ex.Message);
                }
            }
            return null;
        }

        /// <summary>
        /// 请求列表
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var con = cri.Conditions.New();
            con.FieldName = "CreatorId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = currentUserId;
            con.Relationship = Relationship.AND;
            var response = Search(cri);
            return response;
        }
        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="flag">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(AdvancePay Entity, int currentUserId, int flag)
        {
            var parser = new BusinessObjectParser();
            parser.BeginTransaction();
            try
            {
                var result = parser.Save(Entity);
                if (result.ResultFlag)
                {
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.ConditionType = emConditionType.FieldValue;
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = Entity.BaseEntry;
                    con.Relationship = Relationship.AND;
                    var searResult = parser.Search<IAdvancePayRequest>(cri);
                    if (!searResult.ResultFlag)
                    {
                        throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);
                    }
                    var _Entity = searResult.BusinessObjects.FirstOrDefault();
                    if (flag == 1)
                    {
                        (_Entity as AdvancePayRequest).FinalState = Enumerator.emFinalState.Delete;
                        (_Entity as AdvancePayRequest).Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    }
                    if (flag == 2)
                    {
                        (_Entity as AdvancePayRequest).FinalState = Enumerator.emFinalState.Finish;
                    }
                    var secResult = parser.Save<IAdvancePayRequest>(_Entity);
                    if (!secResult.ResultFlag) { throw new Exception("错误:" + secResult.ResultMessage); }
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = Entity
            };
        }
    }
}
