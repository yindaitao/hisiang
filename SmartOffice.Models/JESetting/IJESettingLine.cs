using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 凭证模板行
    /// </summary>
    public interface IJESettingLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  JECode { get; set; }
        
        /// <summary>
        /// 报销类型
        /// </summary>
        System.String  ReimbursementTypeCode { get; set; }
        
        /// <summary>
        /// 报销类型名称
        /// </summary>
        System.String  ReimbursementTypeName { get; set; }
        
        /// <summary>
        /// 记账类型（财务费用发生时）
        /// </summary>
        Enumerator.emJEType?  JEType { get; set; }
        
        /// <summary>
        /// 记账科目代码
        /// </summary>
        System.String  AcctCode { get; set; }
        
        /// <summary>
        /// 记账科目名称
        /// </summary>
        System.String  AcctName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}