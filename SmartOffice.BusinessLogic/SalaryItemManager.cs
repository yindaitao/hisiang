using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 工资项目
    /// </summary>
    public class SalaryItemManager : DocumentData<SalaryItem>
    {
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
