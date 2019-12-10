using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 薪酬项目
    /// </summary>
    public interface ISalaryItem : IBusinessObjectBase , IDocument
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 方案编码
        /// </summary>
        System.Int32?  BaseEntry { get; set; }
        
        /// <summary>
        /// 方案名称
        /// </summary>
        System.String  BaseName { get; set; }
        
        /// <summary>
        /// 字段名称
        /// </summary>
        System.String  FieldCode { get; set; }
        
        /// <summary>
        /// 项目名称
        /// </summary>
        System.String  FieldName { get; set; }
        
        /// <summary>
        /// 计算公式
        /// </summary>
        Enumerator.emYesOrNo  IsFormula { get; set; }
        
        /// <summary>
        /// 公式
        /// </summary>
        System.String  Formula { get; set; }
        
        /// <summary>
        /// 类型
        /// </summary>
        Enumerator.emSalaryItemType  Type { get; set; }
        
        /// <summary>
        /// 值
        /// </summary>
        System.String  Value { get; set; }
        
        /// <summary>
        /// 是否可见
        /// </summary>
        Enumerator.emYesOrNo  IsVisible { get; set; }
        
        /// <summary>
        /// 是否可编辑
        /// </summary>
        Enumerator.emYesOrNo  IsEdit { get; set; }
        
        /// <summary>
        /// 显示类型
        /// </summary>
        System.String  ShowType { get; set; }
        
        /// <summary>
        /// 字段类型
        /// </summary>
        System.String  FieldType { get; set; }
        
        /// <summary>
        /// 数据来源
        /// </summary>
        System.String  Source { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}