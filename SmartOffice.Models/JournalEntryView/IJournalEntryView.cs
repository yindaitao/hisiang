using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 报销财务费用确认
    /// </summary>
    public interface IJournalEntryView : IBusinessObjectBase , ISimple
    {
        #region properties
        
        /// <summary>
        /// 单据类型
        /// </summary>
        System.String  ObjType { get; set; }
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32  DocEntry { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 记账类型（财务费用发生时）
        /// </summary>
        Enumerator.emJEType?  JEType { get; set; }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String  JETypeName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}