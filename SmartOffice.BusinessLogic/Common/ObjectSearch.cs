using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 
    /// </summary>
    /// <typeparam name="IDI"></typeparam>
    public abstract class ObjectSearch<IDI> : ObjectData<IDI>
         where IDI : IBusinessObjectBase
    {

        /// <summary>
        /// 获取当前分支的数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForCompany(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return GetRecordsForCompany(cri, currentUserId);
        }

        /// <summary>
        /// 获取当前分支的数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForCompany(Criteria cri, int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                var lastCon = cri.Conditions.LastOrDefault();
                if (lastCon != null) lastCon.Relationship = Relationship.AND;
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
            }
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForCurrentUser(Criteria cri, int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager && user.UserType != MagicBoxEnumerator.emUserType.UserManager)
            {
                var lastCon = cri.Conditions.LastOrDefault();
                if (lastCon != null) lastCon.Relationship = Relationship.AND;
                var con = cri.Conditions.New();
                con.FieldName = "CreatorId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = currentUserId;
                con.Relationship = Relationship.AND;
            }
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForCurrentUser(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                //用户管理员
                if (user.UserType == MagicBoxEnumerator.emUserType.UserManager)
                {
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                }
                else
                {
                    if (request.type != RequestType.SearchApproved)
                    {
                        var lastCon = cri.Conditions.LastOrDefault();
                        if (lastCon != null) lastCon.Relationship = Relationship.AND;
                        var con = cri.Conditions.New();
                        con.FieldName = "CreatorId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        con.Relationship = Relationship.AND;
                    }
                }
            }
            var response = Search(cri);
            return response;
        }

    }
}
