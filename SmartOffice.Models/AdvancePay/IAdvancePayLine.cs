using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 预支申请明细
    /// </summary>
    public interface IAdvancePayLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 是否复核
        /// </summary>
        Enumerator.emIsRepaymentBorrow  IsInspectAgain { get; set; }
        
        /// <summary>
        /// 复核人Id
        /// </summary>
        System.Int32?  InspectUserId { get; set; }
        
        /// <summary>
        /// 复核人名称
        /// </summary>
        System.String  InspectUserName { get; set; }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  FinalState { get; set; }
        
        /// <summary>
        /// 明细分类
        /// </summary>
        Enumerator.emAdvancePayDetailType  DetailType { get; set; }
        
        /// <summary>
        /// 币种
        /// </summary>
        System.String  Currency { get; set; }
        
        /// <summary>
        /// 单价
        /// </summary>
        System.Decimal  UnitPrice { get; set; }
        
        /// <summary>
        /// 花费金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 可消耗金额
        /// </summary>
        System.Decimal  TotalAmount { get; set; }
        
        /// <summary>
        /// 剩余可消耗金额
        /// </summary>
        System.Decimal  OpenTotalAmount { get; set; }
        
        /// <summary>
        /// 数量
        /// </summary>
        System.Decimal  Count { get; set; }
        
        /// <summary>
        /// 可消耗数量
        /// </summary>
        System.Decimal  TotalCount { get; set; }
        
        /// <summary>
        /// 剩余可消耗数量
        /// </summary>
        System.Decimal  OpenTotalCount { get; set; }
        
        /// <summary>
        /// 单项名称
        /// </summary>
        System.String  ItemName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}