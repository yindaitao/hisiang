using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 薪酬方案
    /// </summary>
    public interface ISalarySolution : IBusinessObjectBase , IDocument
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
        /// 方案名称
        /// </summary>
        System.String  SolutionName { get; set; }
        
        /// <summary>
        /// 薪资类型
        /// </summary>
        Enumerator.emSalaryType  SalaryType { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 薪酬方案-员工集合
        /// </summary>
        ISalarySolutionLines SalarySolutionLines { get; }
		
        /// <summary>
        /// 薪酬方案-权限用户集合
        /// </summary>
        ISalaryAuthorLines SalaryAuthorLines { get; }
		
        #endregion
    }
}