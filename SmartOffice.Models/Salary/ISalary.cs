using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工资明细表
    /// </summary>
    public interface ISalary : IBusinessObjectBase , IDocument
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
        /// 年度
        /// </summary>
        System.String  Year { get; set; }
        
        /// <summary>
        /// 月份
        /// </summary>
        System.String  Month { get; set; }
        
        /// <summary>
        /// 同行人Id
        /// </summary>
        System.String  EmployeeId { get; set; }
        
        /// <summary>
        /// 同行人名称
        /// </summary>
        System.String  EmployeeName { get; set; }
        
        /// <summary>
        /// 方案编码
        /// </summary>
        System.Int32  SolutionId { get; set; }
        
        /// <summary>
        /// 方案名称
        /// </summary>
        System.String  SolutionName { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 工资表-员工集合
        /// </summary>
        ISalaryLines SalaryLines { get; }
		
        #endregion
    }
}