using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 发票号码表
    /// </summary>
    public interface IInvoiceCodeQuery : IBusinessObjectBase, ISimple
    {
        #region properties

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 单据类型
        /// </summary>
        System.String ObjType { get; set; }

        /// <summary>
        /// 单据编号
        /// </summary>
        System.String DocEntry { get; set; }

        /// <summary>
        /// 行号
        /// </summary>
        int LineNum { get; set; }

        /// <summary>
        /// 发票代码
        /// </summary>
        System.String InvoiceCode { get; set; }

        /// <summary>
        /// 发票号码
        /// </summary>
        System.String InvoiceNo { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}