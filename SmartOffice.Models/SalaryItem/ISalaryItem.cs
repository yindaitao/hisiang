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
        System.Int32?  SolutionId { get; set; }
        
        /// <summary>
        /// 方案名称
        /// </summary>
        System.String  SolutionName { get; set; }
        
        /// <summary>
        /// 顺序号
        /// </summary>
        System.Int32 VisibleOrder { get; set; }
        
        /// <summary>
        /// 字段名称
        /// </summary>
        System.String  FieldCode { get; set; }
        
        /// <summary>
        /// 项目名称
        /// </summary>
        System.String  FieldName { get; set; }
        
        /// <summary>
        /// 类型
        /// </summary>
        Enumerator.emSalaryItemType  SalaryItemType { get; set; }
        
        /// <summary>
        /// 值
        /// </summary>
        System.String  Value { get; set; }
        
        /// <summary>
        /// 工资构成（基本项目）
        /// </summary>
        System.String  SBIName { get; set; }
        
        /// <summary>
        /// 是否允许在薪资表显示
        /// </summary>
        Enumerator.emYesOrNo  IsVisible { get; set; }
        
        /// <summary>
        /// 是否允许终端显示
        /// </summary>
        Enumerator.emYesOrNo  IsShowInClient { get; set; }
        
        /// <summary>
        /// 期末是否清除
        /// </summary>
        Enumerator.emYesOrNo  CumulIsClear { get; set; }
        
        /// <summary>
        /// 费用类型Code
        /// </summary>
        System.String  CostTypeCode { get; set; }
        
        /// <summary>
        /// 费用类型名称
        /// </summary>
        System.String  CostTypeName { get; set; }
        
        /// <summary>
        /// 报销类型
        /// </summary>
        System.String  ReimbursementTypeCode { get; set; }
        
        /// <summary>
        /// 报销类型名称
        /// </summary>
        System.String  ReimbursementTypeName { get; set; }
        
        /// <summary>
        /// 是否报销
        /// </summary>
        Enumerator.emYesOrNo  IsRequest { get; set; }
        
        /// <summary>
        /// 是否备注明细
        /// </summary>
        Enumerator.emYesOrNo  IsRemarkDetail { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}