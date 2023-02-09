using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Log;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 应付款单
    /// </summary>
    public class AccountsPayableManager : DocumentData<AccountsPayable>
    {
        /// <summary>
        /// 添加单据
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(AccountsPayable entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try {
                if (string.IsNullOrEmpty(entity.CostTypeCode))
                {
                    throw new Exception("费用类型不允许为空，请检查");
                }
                if (string.IsNullOrEmpty(entity.InvOrganizationCode))
                {
                    throw new Exception("请选择所属部门");
                }
                if (entity.Amount < 0)
                {
                    throw new Exception("应付款金额不能小于0，请检查");
                }
                //确认其他东西没问题，给 DocNum  赋值一下，在页面显示 DocNum  单号
                entity.DocNum = "YFK" + entity.DocEntry.ToString(); 
                var result = Save(entity, currentUserId, parser);
                if (result.RecordCount <= 0) throw new Exception(result.data.ToString());
                return new WebApiResponse()
                {
                    RecordCount = 1,
                    data = entity
                };
            } catch (Exception ex) {
                throw ex;
            }
            
        }


        /// <summary>
        /// 获取未清的余额
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetAccountsPayableBalance(int currentUserId)
        {
            var sql = $@"EXEC GetAccountsPayableBalance {currentUserId}";
            var parser = new BusinessObjectParser();
            var result = parser.ExecuteScalar(sql);
            var balance = Convert.ToDecimal(string.IsNullOrEmpty(result.ToString()) ? "0" : result.ToString());
            return new WebApiResponse
            {
                RecordCount = 1,
                data = balance
            };
        }


        /// <summary>
        /// 获取当前用户未清的数据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetOpenAccountsPayableList(WebApiRequest request, int currentUserId)
        {
            
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Canceled";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "N";
            con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "OpenAmount";
            con.Operation = emOperateSymbol.GRATER_THAN;
            con.ConditionValue = 0;
            con.Relationship = Relationship.AND;

            return GetRecordsForCurrentUser(cri, currentUserId);
        }


    }
}
