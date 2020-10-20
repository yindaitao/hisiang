using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 出纳单行表   视图
    /// </summary>
    public interface IV_PaymentLine : IBusinessObjectBase
    {
        #region properties

        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32 DocEntry { get; set; }

        /// <summary>
        /// 基础单据
        /// </summary>
        System.String BaseEntry { get; set; }

        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String BaseType { get; set; }

        /// <summary>
        /// 基础单据类型名称
        /// </summary>
        System.String BaseTypeName { get; set; }

        /// <summary>
        /// 来源单据编号
        /// </summary>
        System.String BaseNum { get; set; }

        /// <summary>
        /// 费用编码
        /// </summary>
        System.String ReimbursementTypeCode { get; set; }

        /// <summary>
        /// 费用名称
        /// </summary>
        System.String ReimbursementTypeName { get; set; }

        /// <summary>
        /// 创建人Id
        /// </summary>
        System.Int32 CreatorId { get; set; }

        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String Creator { get; set; }

        /// <summary>
        /// 付款金额
        /// </summary>
        System.Decimal Amount { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}