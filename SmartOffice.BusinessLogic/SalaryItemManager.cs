using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;
using System.Linq;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 工资项目
    /// </summary>
    public class SalaryItemManager : DocumentData<SalaryItem>
    {
        /// <summary>
        /// 给工资项目排序
        /// </summary>
        /// <param name="SolutionId"></param>
        /// <returns></returns>
        public WebApiResponse VisOrderSalaryItem(WebApiRequest request, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            Criteria cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var user = UserManager.GetUser(currentUserId, parser);
            var temp = cri.Conditions.LastOrDefault();
            if (temp != null)
            {
                temp.Relationship = Relationship.AND;
            }
            var con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = user.CompanyId;
            con.Relationship = Relationship.AND;
            var sort = cri.Sorts.New();
            sort.FieldName = "VisOrder";
            sort.type = SortType.Ascending;
            var result = parser.Search<SalaryItem>(cri);
            if (result.BusinessObjects.Count > 0)
            {
                var resultn = result.BusinessObjects.ToList();
                var index = 0;
                parser.BeginTransaction();
                try
                {
                    foreach (var item in resultn)
                    {
                        index = index + 1;
                        item.VisOrder = index;
                        item.UIStatus = Enumerator.emUIStatus.Modify;
                        //if (item.Status == emBusinessObjectStatus.Original) continue;
                        var ret = parser.Save<ISalaryItem>(item);
                        if (!ret.ResultFlag)
                        {
                            throw new Exception("更新数据异常:" + ret.ResultMessage.ToString());
                        }
                    }
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                    return new WebApiResponse() { RecordCount = resultn.Count, data = "排序成功" };
                }
                catch (Exception ex)
                {
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                    throw new Exception(ex.Message.ToString());
                }
            }
            return new WebApiResponse() { RecordCount = 1, data = "排序成功" };
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(SalaryItem entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            if (entity.UIStatus != Enumerator.emUIStatus.Delete)
            {
                var user = UserManager.GetUser(currentUserId, parser);
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "FieldCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.FieldCode;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "SolutionId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.SolutionId.ToString();
                if (entity.UIStatus == Enumerator.emUIStatus.Modify)
                {
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.Operation = emOperateSymbol.NOT_EQUAL;
                    con.ConditionValue = entity.DocEntry;
                }
                var result = parser.SearchCounter<ISalaryItem>(cri);
                if (result > 0) throw new Exception($"【{entity.FieldCode}】项目代码在系统中已存在，请更换一个");
            }
            return base.Save(entity, currentUserId, parser);
        }
    }
}
