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
        /// 经度
        /// </summary>
        System.String Longitude { get; set; }

        /// <summary>
        /// 纬度
        /// </summary>
        System.String Latitude { get; set; }

        /// <summary>
        /// 限制半径
        /// </summary>
        System.Decimal? LimitRadius { get; set; }

        /// <summary>
        /// 考勤依据
        /// </summary>
        Enumerator.emAttendanceAccording? AttendanceAccording { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 打卡人员集合
        /// </summary>
        IScheduleLines ScheduleLines { get; }
		
        /// <summary>
        /// 打卡位置集合
        /// </summary>
        IExtraLongLatLines ExtraLongLatLines { get; }
		
        /// <summary>
        /// 工作时间集合
        /// </summary>
        IScheduleWorkLines ScheduleWorkLines { get; }
		
        #endregion
    }
}