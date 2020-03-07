using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 薪酬方案
    /// </summary>
    public class SalarySolutionManager : DocumentData<SalarySolution>
    {
        ///// <summary>
        ///// 添加单据
        ///// 进审批流程
        ///// </summary>
        ///// <param name="diEntity"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse Save(SalarySolution entity, int currentUserId)
        //{
        //    var parser = new BusinessObjectParser();
        //    SaveInApprove(parser, entity, currentUserId);
        //    return new WebApiResponse()
        //    {
        //        RecordCount = 1,
        //        data = entity
        //    };
        //}

        /// <summary>
        /// 根据权限用户获取薪资方案记录
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsByAuthor(WebApiRequest request, int currentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                var user = UserManager.GetUser(currentUserId);
                if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
                {
                    if (cri.Conditions.Count > 0)
                    {
                        var lastCon = cri.Conditions[cri.Conditions.Count - 1];
                        if (lastCon != null) lastCon.Relationship = Relationship.AND;
                        var con = cri.Conditions.New();
                        con.FieldName = "CompanyId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = user.CompanyId;
                        con.Relationship = Relationship.AND;
                    }
                    else { }
                }
                var childCri = cri.ChildCriterias.New();
                childCri.BusinessObjectTypeName = "SalaryAuthorLine";
                childCri.BusinessObjectSearchType = emChildBusinessObjectSearchType.Search;
                var childcon = childCri.Conditions.New();
                childcon.FieldName = "UserId";
                childcon.Operation = emOperateSymbol.EQUAL;
                childcon.ConditionValue = currentUserId;
                var ret = parser.Search<ISalarySolution>(cri);
                if (!ret.ResultFlag)
                {
                    throw new Exception("异常:" + ret.ResultMessage.ToString());
                }
                var counter = parser.SearchCounter<SalarySolution>(cri);
                return new WebApiResponse() { RecordCount = counter, data = ret.BusinessObjects };
            }
            catch (Exception ex)
            {
                throw new Exception("异常:" + ex.Message.ToString());
            }
        }
    }
}
