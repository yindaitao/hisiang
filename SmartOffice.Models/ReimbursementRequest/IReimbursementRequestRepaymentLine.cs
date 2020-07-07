using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲销借款明细
    /// </summary>
    public interface IReimbursementRequestRepaymentLine : IBusinessObjectBase , IDocumentLine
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
        /// 还款金额
        /// </summary>
        System.Decimal  Amount { get; set; }

        /// <summary>
        /// 上次余额（是指的本次冲销之前这笔借款的余额）
        /// </summary>
        System.Decimal OpenAmount { get; set; }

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