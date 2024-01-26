using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 付款单明细
    /// </summary>
    public interface IPurchasePaymentLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 资产编码
        /// </summary>
        System.String  ItemCode { get; set; }
        
        /// <summary>
        /// 资产名称
        /// </summary>
        System.String  ItemName { get; set; }
        
        /// <summary>
        /// 数量
        /// </summary>
        System.Int32?  Qty { get; set; }

        /// <summary>
        /// 发票类型
        /// </summary>
        System.String VatCode { get; set; }

        /// <summary>
        /// 发票类型名称
        /// </summary>
        System.String VatName { get; set; }

        /// <summary>
        /// 税率
        /// </summary>
        System.Decimal?  VatRate { get; set; }
        
        /// <summary>
        /// 税额
        /// </summary>
        System.Decimal?  AmountVat { get; set; }
        
        /// <summary>
        /// 含税金额
        /// </summary>
        System.Decimal?  Amount { get; set; }
        
        /// <summary>
        /// 不含税金额
        /// </summary>
        System.Decimal?  AmountBeforeVat { get; set; }

        /// <summary>
        /// 含税总价
        /// </summary>
        System.Decimal? AmountTotal { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}