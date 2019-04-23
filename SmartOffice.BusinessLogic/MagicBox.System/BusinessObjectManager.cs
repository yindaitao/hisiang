using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using MagicBox.Common.WebApi;
using SmartOffice.Models;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 
    /// </summary>
    public class BusinessObjectManager : BusinessObjectSearch<BusinessObject>
    {
        /// <summary>
        /// 
        /// </summary>
        /// <param name="ObjectCode"></param>
        /// <returns></returns>
        public override WebApiResponse GetRecords(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 获取审批对象
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetApproveObjects(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            ICondition con = null;
            if (cri.Conditions.Count() > 0)
            {
                con = cri.Conditions.LastOrDefault();
                con.Relationship = Relationship.AND;
                
            }
            con = cri.Conditions.New();
            con.FieldName = "IsApprove";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "Y";
            return Search(cri);
        }
    }
}
