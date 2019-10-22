using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 预约会议室
    /// </summary>
    public interface IMeeting : IBusinessObjectBase , IDocument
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
        /// 会议室编码
        /// </summary>
        System.String  MeetingroomCode { get; set; }
        
        /// <summary>
        /// 会议室名称
        /// </summary>
        System.String  MeetingroomName { get; set; }
        
        /// <summary>
        /// 申请人Id
        /// </summary>
        System.Int32  ApplicantId { get; set; }
        
        /// <summary>
        /// 申请人名称
        /// </summary>
        System.String  ApplicantName { get; set; }
        
        /// <summary>
        /// 会议主题
        /// </summary>
        System.String  Subject { get; set; }
        
        /// <summary>
        /// 会议提醒事项
        /// </summary>
        System.String  Issue { get; set; }
        
        /// <summary>
        /// 会议方式
        /// </summary>
        Enumerator.emMeetingType  MeetingType { get; set; }
        
        /// <summary>
        /// 参会人数
        /// </summary>
        System.Int32?  PersonQty { get; set; }
        
        /// <summary>
        /// 预计开始时间
        /// </summary>
        System.DateTime?  BeginDate { get; set; }
        
        /// <summary>
        /// 预计结束时间
        /// </summary>
        System.DateTime?  EndDate { get; set; }
        
        /// <summary>
        /// 提前多少时间进行通知（分钟）
        /// </summary>
        System.Int32?  NoticeTime { get; set; }
        
        /// <summary>
        /// 会议记录人Id
        /// </summary>
        System.Int32  RecorderId { get; set; }
        
        /// <summary>
        /// 会议记录人名称
        /// </summary>
        System.String  RecorderName { get; set; }
        
        /// <summary>
        /// 会议记录
        /// </summary>
        System.String  MeetingNotes { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 参会人员集合
        /// </summary>
        IMeetingLines MeetingLines { get; }
		
        #endregion
    }
}