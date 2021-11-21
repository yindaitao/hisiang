using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 上班休息时间
    /// </summary>
    public interface IScheduleRestLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 排班编码
        /// </summary>
        System.String  ScheduleCode { get; set; }
        
        /// <summary>
        /// 工作时间
        /// </summary>
        System.Int32  ParentLineNum { get; set; }
        
        /// <summary>
        /// 工作制
        /// </summary>
        Enumerator.emTimeType  RestStartTimeType { get; set; }
        
        /// <summary>
        /// 开始时间
        /// </summary>
        System.String  RestStartTime { get; set; }
        
        /// <summary>
        /// 工作制
        /// </summary>
        Enumerator.emTimeType  RestEndTimeType { get; set; }
        
        /// <summary>
        /// 结束时间
        /// </summary>
        System.String  RestEndTime { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}