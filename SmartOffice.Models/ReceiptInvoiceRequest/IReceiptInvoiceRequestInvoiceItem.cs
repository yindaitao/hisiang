using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款开票申请行 - 发票项目
    /// </summary>
    public interface IReceiptInvoiceRequestInvoiceItem : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 发票项目名称
        /// </summary>
        System.String  InvoiceItemName { get; set; }
        
        /// <summary>
        /// 规格型号
        /// </summary>
        System.String  Standard { get; set; }
        
        /// <summary>
        /// 单位
        /// </summary>
        System.String  MeasuringUnit { get; set; }
        
        /// <summary>
        /// 数量
        /// </summary>
        System.Int32?  Num { get; set; }
        
        /// <summary>
        /// 开票金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}