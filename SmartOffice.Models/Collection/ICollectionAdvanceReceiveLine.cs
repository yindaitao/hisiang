using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款冲预收单据
    /// </summary>
    public interface ICollectionAdvanceReceiveLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 单据号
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

        /// <summary>
        ///总额
        /// </summary>
        System.Decimal TotalAmount { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}