using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款开票单据
    /// </summary>
    public interface ICollectionSource : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 单据号
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}