using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 费用报销明细
    /// </summary>
    public interface IReimbursementLine : IBusinessObjectBase, IDocumentLine
    {
        #region properties

        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String BaseType { get; set; }

        /// <summary>
        /// 基础单据
        /// </summary>
        System.String BaseEntry { get; set; }

        /// <summary>
        /// 基础单据
        /// </summary>
        System.String BaseDocNum { get; set; }

        /// <summary>
        /// 报销类型
        /// </summary>
        System.String ReimbursementTypeCode { get; set; }

        /// <summary>
        /// 报销类型名称
        /// </summary>
        System.String ReimbursementTypeName { get; set; }

        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal Amount { get; set; }

        /// <summary>
        /// 单据张数
        /// </summary>
        System.Int32? Count { get; set; }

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
        System.Decimal? VatRate { get; set; }

        /// <summary>
        /// 不含税金额
        /// </summary>
        System.Decimal? AmountBeforeVat { get; set; }

        /// <summary>
        /// 税额
        /// </summary>
        System.Decimal? AmountVat { get; set; }

        /// <summary>
        /// 开票日期
        /// </summary>
        System.DateTime? InvoiceDate { get; set; }

        /// <summary>
        /// 发票代码
        /// </summary>
        System.String InvoiceCode { get; set; }

        /// <summary>
        /// 发票号码
        /// </summary>
        System.String InvoiceNo { get; set; }

        /// <summary>
        /// 币种
        /// </summary>
        System.String Currency { get; set; }

        /// <summary>
        /// 资产代码
        /// </summary>
        System.String AssetCode { get; set; }

        /// <summary>
        /// 资产名称
        /// </summary>
        System.String AssetName { get; set; }

        /// <summary>
        /// 图片名称
        /// </summary>
        System.String ImgName { get; set; }

        /// <summary>
        /// 图片路径
        /// </summary>
        System.String Imgs { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}