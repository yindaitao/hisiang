using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲收款单
    /// </summary>
    public interface IReimbursementCollectionLine : IBusinessObjectBase , IDocumentLine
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
        /// 原单据编号
        /// </summary>
        System.String BaseNum { get; set; }

        /// <summary>
        /// 付款金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 收款总额
        /// </summary>
        System.Decimal  TotalAmount { get; set; }

        /// <summary>
        /// 上次余额（是指的本次冲销之前这笔预付款的余额）
        /// </summary>
        System.Decimal OpenAmount { get; set; }

        /// <summary>
        /// 收款日期
        /// </summary>
        System.DateTime  CollectionDate { get; set; }
        
        /// <summary>
        /// 收款备注
        /// </summary>
        System.String  CollectionReason { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}