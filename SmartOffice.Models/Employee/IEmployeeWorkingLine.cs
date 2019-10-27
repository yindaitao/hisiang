using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工作经历
    /// </summary>
    public interface IEmployeeWorkingLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 工号
        /// </summary>
        System.String  EmployeeId { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 入职时间
        /// </summary>
        System.DateTime?  StartDate { get; set; }
        
        /// <summary>
        /// 离职时间
        /// </summary>
        System.DateTime?  EndDate { get; set; }
        
        /// <summary>
        /// 职位名称
        /// </summary>
        System.String  JobTitle { get; set; }
        
        /// <summary>
        /// 离职原因
        /// </summary>
        System.String  TermReason { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}