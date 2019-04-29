using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅费报销冲销借款明细
    /// </summary>
    public interface IBusinesstravelRequestRepaymentLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 冲销金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 借款总额
        /// </summary>
        System.Decimal  TotalAmount { get; set; }
        
        /// <summary>
        /// 偿还金额
        /// </summary>
        System.Decimal  RepaymentAmount { get; set; }
        
        /// <summary>
        /// 剩余未还
        /// </summary>
        System.Decimal  LastAmount { get; set; }
        
        /// <summary>
        /// 借款日期
        /// </summary>
        System.DateTime  BorrowDate { get; set; }
        
        /// <summary>
        /// 借款单据编号
        /// </summary>
        System.String  BorrowRequestDocEntry { get; set; }
        
        /// <summary>
        /// 借款用途
        /// </summary>
        System.String  BorrowReason { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}