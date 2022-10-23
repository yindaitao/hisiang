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
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 工号
        /// </summary>
        System.String EmployeeId { get; set; }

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
        Enumerator.emTermReason? TermReason { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}