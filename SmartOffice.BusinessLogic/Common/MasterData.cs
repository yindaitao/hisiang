using MagicBox;
using System;
using System.Collections.Generic;
using System.Linq;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 主数据对象的抽象类
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public abstract class MasterData<IDI> : ObjectSearch<IDI>
        where IDI : IBusinessObjectBase
    {

        ///// <summary>
        ///// 根据当前用户获取数据
        ///// </summary>
        ///// <param name="request"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        //{
        //    var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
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

        /// <summary>
        /// 保存业务对象
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveInApprove(IDI diEntity, int currentUserId)
        {
            var parser = new BusinessObjectParser();

            SaveInApprove(parser, diEntity, currentUserId);

            return new WebApiResponse
            {
                RecordCount = 1,
                data = diEntity
            };
        }

    }
}
