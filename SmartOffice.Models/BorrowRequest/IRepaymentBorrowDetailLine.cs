using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 费用报销申请明细
    /// </summary>
    public interface IRepaymentBorrowDetailLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32?  ADocEntry { get; set; }
        
        /// <summary>
        /// 单据行号
        /// </summary>
        System.Int32?  ALineNum { get; set; }
        
        /// <summary>
        /// 单据日期
        /// </summary>
        System.DateTime?  BCreateDate { get; set; }
        
        /// <summary>
        /// 备注
        /// </summary>
        System.String  ARemarks { get; set; }
        
        /// <summary>
        /// 偿还金额
        /// </summary>
        System.Decimal  ARepaymentAmount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}