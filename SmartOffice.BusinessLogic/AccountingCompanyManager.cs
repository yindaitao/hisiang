using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    public class AccountingCompanyManager: MasterData<IAccountingCompany>
    {
        /// <summary>
        /// 获取记账公司的支付方式数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetPaymentList(WebApiRequest request, int currentUserId)
        {
            try
            {
                //var parser = new BusinessObjectParser();
                //var cril = MagicBoxSystemUtilities.AdpaterCriteria(request);
                //var cri = new Criteria();
                //var con = cri.Conditions.New();
                //con.FieldName = "ACCode";
                //con.Operation = emOperateSymbol.EQUAL;
                //con.ConditionValue = cril.Conditions[0].ConditionValue;
                //con.Relationship = Relationship.AND;
                //var result = parser.Search<AccountingCompanyPaymentTypeLine>(cri);

                var parser = new BusinessObjectParser();
                var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                var result = parser.Search<AccountingCompanyPaymentTypeLine>(cri);


                if (!result.ResultFlag)
                {
                    throw new Exception("查询数据异常:" + result.ResultMessage.ToString());
                }
                var counter = parser.SearchCounter<AccountingCompanyPaymentTypeLine>(cri);
                return new WebApiResponse() { RecordCount = counter, data = result.BusinessObjects.ToList() };
            }
            catch (Exception ex)
            {
                throw new Exception("异常:" + ex.Message.ToString());
            }
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(AccountingCompany entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

    }
}
