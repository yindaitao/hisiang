using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 排班调整计划
    /// </summary>
    public interface IScheduleChangingPlan : IBusinessObjectBase , IDocument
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
        /// 部门代码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 记账公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 执行时间
        /// </summary>
        System.DateTime  ImplDate { get; set; }
        
        /// <summary>
        /// 来自排班
        /// </summary>
        System.String  FromSchedule { get; set; }
        
        /// <summary>
        /// 来自排班名称
        /// </summary>
        System.String  FromScheduleName { get; set; }
        
        /// <summary>
        /// 去向排班
        /// </summary>
        System.String  ToSchedule { get; set; }
        
        /// <summary>
        /// 去向排班名称
        /// </summary>
        System.String  ToScheduleName { get; set; }
        
        /// <summary>
        /// 员工Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 员工
        /// </summary>
        System.String  UserName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}