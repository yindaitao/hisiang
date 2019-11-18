using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 报销财务费用确认
    /// </summary>
    public interface IJournalEntry : IBusinessObjectBase , ISimple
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
        /// 报销类型
        /// </summary>
        System.String  ReimbursementTypeCode { get; set; }
        
        /// <summary>
        /// 报销类型名称
        /// </summary>
        System.String  ReimbursementTypeName { get; set; }
        
        /// <summary>
        /// 发票类型
        /// </summary>
        System.String  VatCode { get; set; }
        
        /// <summary>
        /// 发票类型名称
        /// </summary>
        System.String  VatName { get; set; }
        
        /// <summary>
        /// 税率
        /// </summary>
        System.Decimal  VatRate { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 记账类型（财务费用发生时）
        /// </summary>
        Enumerator.emJEType?  JEType { get; set; }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String  JETypeName { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  DividingAmount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}