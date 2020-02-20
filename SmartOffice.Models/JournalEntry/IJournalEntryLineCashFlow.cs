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
        /// 现金流量项目
        /// </summary>
        System.String  cash_item { get; set; }
        
        /// <summary>
        /// 借方金额
        /// </summary>
        System.Decimal  Debit { get; set; }
        
        /// <summary>
        /// 贷方金额
        /// </summary>
        System.Decimal  Credit { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}