using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 还款明细行
    /// </summary>
    public interface IRepaymentLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据
        /// </summary>
        System.String  BaseEntry { get; set; }

        /// <summary>
        /// 基础单据编号
        /// </summary>
        System.String BaseNum { get; set; }

        /// <summary>
        /// 还款金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 借款总额
        /// </summary>
        System.Decimal  TotalAmount { get; set; }
        
        /// <summary>
        /// 借款日期
        /// </summary>
        System.DateTime  BorrowDate { get; set; }
        
        /// <summary>
        /// 借款原因
        /// </summary>
        System.String  BorrowReason { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}