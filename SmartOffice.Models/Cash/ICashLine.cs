using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 出纳明细
    /// </summary>
    public interface ICashLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据类型名称
        /// </summary>
        //System.String  BaseTypeName { get; set; }
        
        /// <summary>
        /// 基础单据
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 付款金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}