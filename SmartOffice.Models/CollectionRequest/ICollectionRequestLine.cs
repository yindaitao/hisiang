using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 发票信息
    /// </summary>
    public interface ICollectionRequestLine : IBusinessObjectBase, IDocumentLine
    {
        #region properties

        /// <summary>
        /// 单据类型
        /// </summary>
        System.String BaseType { get; set; }

        /// <summary>
        /// 单据编码
        /// </summary>
        System.String BaseEntry { get; set; }

        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal Amount { get; set; }

        /// <summary>
        /// 开票公司Id
        /// </summary>
        System.String InvCompanyId { get; set; }

        /// <summary>
        /// 开票公司名称
        /// </summary>
        System.String InvCompanyName { get; set; }

        /// <summary>
        /// 发票类型
        /// </summary>
        Enumerator.emInvoice? InvoiceType { get; set; }

        /// <summary>
        /// 发票抬头
        /// </summary>
        System.String InvoiceTitle { get; set; }

        /// <summary>
        /// 发票备注
        /// </summary>
        System.String InvoiceRemarks { get; set; }

        /// <summary>
        /// 发票日期
        /// </summary>
        System.DateTime? InvoiceDate { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}