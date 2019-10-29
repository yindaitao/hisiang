using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 打印
    /// </summary>
    public class PrintReportManager:DocumentData<PrintReport>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(PrintReport entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// 根据报表Id和编码删除打印报表
        /// </summary>
        /// <param name="DocEntry"></param>
        /// <returns></returns>
        public string Delete(string ReportId,string CompanyId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                string result = null;
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "ReportId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ReportId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";//应收核销单号
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = CompanyId;
                var data = parser.Search<IPrintReport>(cri);
                if (data.ResultFlag == false)
                {
                    throw new Exception(data.ResultMessage);
                }
                parser.BeginTransaction();
                var report = data.BusinessObjects.ToList();
                foreach (var itemn in report)
                {
                    itemn.Delete();
                    var reportSaveResult = parser.Save<IPrintReport>(itemn);
                    if (data.ResultFlag == false) throw new Exception(data.ResultMessage);
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);

                var count = parser.SearchCounter<IPrintReport>(cri);
                if (count <= 0)
                {
                    result = "刪除成功！";
                }
                return result;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
}
