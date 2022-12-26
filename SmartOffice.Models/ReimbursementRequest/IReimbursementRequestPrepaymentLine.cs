using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲预付款
    /// </summary>
    public interface IReimbursementRequestPrepaymentLine : IBusinessObjectBase , IDocumentLine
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
        /// 预付款DocNum
        /// </summary>
        System.String BaseNum { get; set; }

        /// <summary>
        /// 预付款凭证号
        /// </summary>
        System.String BaseVoucherNo { get; set; }


        /// <summary>
        /// 上次余额（是指的本次冲销之前这笔预付款的余额）
        /// </summary>
        System.Decimal OpenAmount { get; set; }

        /// <summary>
        /// 预付款总额
        /// </summary>
        System.Decimal  TotalAmount { get; set; }
        
        /// <summary>
        /// 付款日期
        /// </summary>
        System.DateTime  PrepaymentDate { get; set; }
        
        /// <summary>
        /// 预付款原因
        /// </summary>
        System.String  PrepaymentReason { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}