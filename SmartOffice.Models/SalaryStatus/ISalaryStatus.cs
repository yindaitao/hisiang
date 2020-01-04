using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工资表
    /// </summary>
    public interface ISalaryStatus : IBusinessObjectBase , IDocument, IApprove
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
        /// 方案编码
        /// </summary>
        System.Int32 SolutionId { get; set; }

        /// <summary>
        /// 方案名称
        /// </summary>
        System.String SolutionName { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}