using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 记账凭证行-现金流
    /// </summary>
    public interface IJournalEntryLineCashFlow : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 记账凭证行
        /// </summary>
        System.Int32  ParentLineNum { get; set; }
        
        /// <summary>
        /// 现金流量代码
        /// </summary>
        System.String  CashItem { get; set; }
        
        /// <summary>
        /// 现金流量名称
        /// </summary>
        System.String  CashConten { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}