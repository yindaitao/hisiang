using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 合同付款条款
    /// </summary>
    public interface IContractPaymentTerm : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 条款
        /// </summary>
        System.String  Term { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }

        /// <summary>
        /// 未清金额
        /// </summary>
        System.Decimal OpenAmount { get; set; }

        /// <summary>
        /// 日期
        /// </summary>
        System.DateTime?  Payment { get; set; }
        
        /// <summary>
        /// 其他说明
        /// </summary>
        System.String  Content { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}