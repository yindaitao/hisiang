using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 每人每天排班日志
    /// </summary>
    public interface IEveryUserDayScheduleLog : IBusinessObjectBase , IDocument
    {
        #region properties
        
        /// <summary>
        /// 可用
        /// </summary>
        Enumerator.emYesOrNo  Activated { get; set; }
        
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
        /// 微信上班前提醒时间
        /// </summary>
        System.Int32?  BeforeWork { get; set; }
        
        /// <summary>
        /// 微信下班后提醒时间
        /// </summary>
        System.Int32?  AfterWork { get; set; }
        
        /// <summary>
        /// 弹性工作制
        /// </summary>
        Enumerator.emWorkType  WorkType { get; set; }
        
        /// <summary>
        /// 每天标准工时
        /// </summary>
        System.Decimal  Day { get; set; }
        
        /// <summary>
        /// 每周工作时间
        /// </summary>
        System.Decimal  Week { get; set; }
        
        /// <summary>
        /// 每月工作时间
        /// </summary>
        System.Decimal  Month { get; set; }
        
        /// <summary>
        /// 第一段最早上班时间
        /// </summary>
        System.String  FirstEarliestOnTime { get; set; }
        
        /// <summary>
        /// 第一段标准上班时间
        /// </summary>
        System.String  FirstOnTime { get; set; }
        
        /// <summary>
        /// 第一段最晚上班时间
        /// </summary>
        System.String  FirstLatestOnTime { get; set; }
        
        /// <summary>
        /// 第一段标准下班时间
        /// </summary>
        System.String  FirstOffTime { get; set; }
        
        /// <summary>
        /// 第二段标准上班时间
        /// </summary>
        System.String  SecondOnTime { get; set; }
        
        /// <summary>
        /// 第二段最早下班时间
        /// </summary>
        System.String  SecondEarliestOffTime { get; set; }
        
        /// <summary>
        /// 第二段标准下班时间
        /// </summary>
        System.String  SecondOffTime { get; set; }
        
        /// <summary>
        /// 第二段最晚下班时间
        /// </summary>
        System.String  SecondLatestOffTime { get; set; }
        
        /// <summary>
        /// 考勤依据
        /// </summary>
        Enumerator.emAttendanceAccording?  AttendanceAccording { get; set; }
        
        /// <summary>
        /// WifiMac地址
        /// </summary>
        System.String  WifiMac { get; set; }
        
        /// <summary>
        /// 经度
        /// </summary>
        System.String  Longitude { get; set; }
        
        /// <summary>
        /// 纬度
        /// </summary>
        System.String  Latitude { get; set; }
        
        /// <summary>
        /// 限制半径
        /// </summary>
        System.Decimal?  LimitRadius { get; set; }
        
        /// <summary>
        /// 记录日期
        /// </summary>
        System.DateTime  ScheduleDate { get; set; }
        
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