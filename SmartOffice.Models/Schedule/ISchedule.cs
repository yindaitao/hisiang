using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 排班管理
    /// </summary>
    public interface ISchedule : IBusinessObjectBase , IMasterData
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
        /// 排班编码
        /// </summary>
        System.String  ScheduleCode { get; set; }
        
        /// <summary>
        /// 排班名称
        /// </summary>
        System.String  ScheduleName { get; set; }
        
        /// <summary>
        /// 排班生效日期
        /// </summary>
        System.DateTime?  StartValidDate { get; set; }
        
        /// <summary>
        /// 排班结束日期
        /// </summary>
        System.DateTime?  EndValidDate { get; set; }
        
        /// <summary>
        /// 弹性工作制
        /// </summary>
        Enumerator.emWorkType  WorkType { get; set; }
        
        /// <summary>
        /// 第一段最早上班时间
        /// </summary>
        System.DateTime?  FirstEarliestOnTime { get; set; }
        
        /// <summary>
        /// 第一段标准上班时间
        /// </summary>
        System.DateTime?  FirstOnTime { get; set; }
        
        /// <summary>
        /// 第一段最晚上班时间
        /// </summary>
        System.DateTime?  FirstLatestOnTime { get; set; }
        
        /// <summary>
        /// 第一段标准下班时间
        /// </summary>
        System.DateTime?  FirstOffTime { get; set; }
        
        /// <summary>
        /// 第二段标准上班时间
        /// </summary>
        System.DateTime?  SecondOnTime { get; set; }
        
        /// <summary>
        /// 第二段最早下班时间
        /// </summary>
        System.DateTime?  SecondEarliestOffTime { get; set; }
        
        /// <summary>
        /// 第二段标准下班时间
        /// </summary>
        System.DateTime?  SecondOffTime { get; set; }
        
        /// <summary>
        /// 第二段最晚下班时间
        /// </summary>
        System.DateTime?  SecondLatestOffTime { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 排班管理-人员集合
        /// </summary>
        IScheduleLines ScheduleLines { get; }
		
        #endregion
    }
}