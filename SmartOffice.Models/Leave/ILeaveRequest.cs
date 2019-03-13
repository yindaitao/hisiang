using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 请假申请
    /// </summary>
    public interface ILeaveRequest : IBusinessObjectBase , IDocument, IApprove
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 部门代码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 更新时间
        /// </summary>
        System.DateTime?  BeginDate { get; set; }
        
        /// <summary>
        /// 更新时间
        /// </summary>
        System.DateTime?  EndDate { get; set; }
        
        /// <summary>
        /// 
        /// </summary>
        System.Decimal  LeaveHours { get; set; }
        
        /// <summary>
        /// 请假类型
        /// </summary>
        Enumerator.emLeaveType  LeaveType { get; set; }
        
        /// <summary>
        /// 请假事由
        /// </summary>
        System.String  Cause { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}