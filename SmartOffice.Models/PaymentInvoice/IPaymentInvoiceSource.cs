using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 付款开票行 - 来源单据
    /// </summary>
    public interface IPaymentInvoiceSource : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 源单据类型-合同
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 源单据编码-合同
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 未清金额
        /// </summary>
        System.Decimal?  OpenAmount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}