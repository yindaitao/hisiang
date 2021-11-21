using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工作时间
    /// </summary>
    public interface IScheduleWorkLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 排班编码
        /// </summary>
        System.String  ScheduleCode { get; set; }
        
        /// <summary>
        /// 工作日
        /// </summary>
        System.Int32  WeekDay { get; set; }
        
        /// <summary>
        /// 弹性上下班
        /// </summary>
        Enumerator.emYesOrNo  Flexible { get; set; }
        
        /// <summary>
        /// 上下班时间前后浮动
        /// </summary>
        System.Int32  FlexibleTime { get; set; }
        
        /// <summary>
        /// 标准上班时间
        /// </summary>
        System.String  WorkOnTime { get; set; }
        
        /// <summary>
        /// 工作制
        /// </summary>
        Enumerator.emTimeType  WorkTimeType { get; set; }
        
        /// <summary>
        /// 标准下班时间
        /// </summary>
        System.String  WorkOffTime { get; set; }
        
        /// <summary>
        /// 最早打卡时间
        /// </summary>
        System.String  EarliestCheckInTime { get; set; }
        
        /// <summary>
        /// 工作制
        /// </summary>
        Enumerator.emTimeType  CheckInTimeType { get; set; }
        
        /// <summary>
        /// 最晚打卡时间
        /// </summary>
        System.String  LatestCheckInTime { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 上班休息时间集合
        /// </summary>
        IScheduleRestLines ScheduleRestLines { get; }
		
        #endregion
    }
}