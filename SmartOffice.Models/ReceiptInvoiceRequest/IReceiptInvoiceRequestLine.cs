using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models.Models
{
    /// <summary>
    /// 收款发票 - 发票明细
    /// </summary>
    public interface IReceiptInvoiceRequestLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 开票金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 单据张数
        /// </summary>
        System.Int32?  Count { get; set; }
        
        /// <summary>
        /// 发票类型
        /// </summary>
        System.String  VatCode { get; set; }
        
        /// <summary>
        /// 发票类型名称
        /// </summary>
        System.String  VatName { get; set; }
        
        /// <summary>
        /// 税率
        /// </summary>
        System.Decimal  VatRate { get; set; }
        
        /// <summary>
        /// 不含税金额
        /// </summary>
        System.Decimal  AmountBeforeVat { get; set; }
        
        /// <summary>
        /// 税额
        /// </summary>
        System.Decimal  AmountVat { get; set; }
        
        /// <summary>
        /// 开票日期
        /// </summary>
        System.DateTime?  InvoiceDate { get; set; }
        
        /// <summary>
        /// 发票代码
        /// </summary>
        System.String  InvoiceCode { get; set; }
        
        /// <summary>
        /// 发票号码
        /// </summary>
        System.String  InvoiceNo { get; set; }
        
        /// <summary>
        /// 规格型号
        /// </summary>
        System.String  Standard { get; set; }
        
        /// <summary>
        /// 单位
        /// </summary>
        System.String  MeasuringUnit { get; set; }
        
        /// <summary>
        /// 图片名称
        /// </summary>
        System.String  ImgName { get; set; }
        
        /// <summary>
        /// 图片路径
        /// </summary>
        System.String  Imgs { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}