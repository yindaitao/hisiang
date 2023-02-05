using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅报销冲应付款明细
    /// </summary>
    public interface IBusinessTravelAccountsPayableLine : IBusinessObjectBase , IDocumentLine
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
        /// 上次余额（是指的本次冲销之前的余额）
        /// </summary>
        System.Decimal OpenAmount { get; set; }


        /// <summary>
        /// 付款金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 总额
        /// </summary>
        System.Decimal  TotalAmount { get; set; }
        
        
        #endregion
        #region Collection
		
        #endregion
    }
}