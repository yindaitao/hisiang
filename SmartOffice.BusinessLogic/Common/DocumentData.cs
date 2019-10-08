using MagicBox.Core;
using System;
using System.Linq;
using MagicBox.Models;
using MagicBox.Common.WebApi;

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

        ///// <summary>
        ///// 获取当前分支的数据
        ///// </summary>
        ///// <param name="request"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse GetRecordsForCompany(WebApiRequest request, int currentUserId)
        //{
        //    var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
        //    return GetRecordsForCompany(cri, currentUserId);
        //}

        ///// <summary>
        ///// 获取当前分支的数据
        ///// </summary>
        ///// <param name="request"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse GetRecordsForCompany(Criteria cri, int currentUserId)
        //{
        //    var user = UserManager.GetUser(currentUserId);
        //    if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
        //    {
        //        var lastCon = cri.Conditions.LastOrDefault();
        //        if (lastCon != null) lastCon.Relationship = Relationship.AND;
        //        var con = cri.Conditions.New();
        //        con.FieldName = "CompanyId";
        //        con.Operation = emOperateSymbol.EQUAL;
        //        con.ConditionValue = user.CompanyId;
        //        con.Relationship = Relationship.AND;
        //    }
        //    var response = Search(cri);
        //    return response;
        //}

        ///// <summary>
        ///// 根据当前用户获取数据
        ///// </summary>
        ///// <param name="request"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse GetRecordsForCurrentUser(WebApiRequest request, int currentUserId)
        //{
        //    var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
        //    var lastCon = cri.Conditions.LastOrDefault();
        //    if (lastCon != null) lastCon.Relationship = Relationship.AND;
        //    var con = cri.Conditions.New();
        //    con.FieldName = "CreatorId";
        //    con.Operation = emOperateSymbol.EQUAL;
        //    con.ConditionValue = currentUserId;
        //    con.Relationship = Relationship.AND;
        //    var response = Search(cri);
        //    return response;
        //}

    }
}
