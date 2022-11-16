using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 出勤记录（工作记录）
    /// </summary>
    public interface IWorkRecord : IBusinessObjectBase , IDocument, IApprove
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
        /// 审批次数
        /// </summary>
        System.Int32?  ApprovalCount { get; set; }
        
        /// <summary>
        /// 数据来源
        /// </summary>
        Enumerator.emDataFrom  DataFrom { get; set; }
        
        /// <summary>
        /// 打卡点地址
        /// </summary>
        System.String  RecordAddress { get; set; }
        
        /// <summary>
        /// 打卡备注图片
        /// </summary>
        System.String  RecordPicPath { get; set; }
        
        /// <summary>
        /// 打卡备注
        /// </summary>
        System.String  RecordRemarks { get; set; }
        
        /// <summary>
        /// 打卡用户Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 打卡用户
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 打卡时间（年月日时分秒）
        /// </summary>
        System.DateTime  CheckDatetime { get; set; }
        
        /// <summary>
        /// 打卡类型
        /// </summary>
        Enumerator.emCheckType  CheckType { get; set; }
        
        /// <summary>
        /// 考勤打卡类型依据
        /// </summary>
        Enumerator.emAttendanceAccording?  AttendanceAccording { get; set; }
        
        /// <summary>
        /// 当前排班纬度
        /// </summary>
        System.String  ScheduleLat { get; set; }
        
        /// <summary>
        /// 当前排班经度
        /// </summary>
        System.String  ScheduleLng { get; set; }
        
        /// <summary>
        /// 当前排班限制半径
        /// </summary>
        System.Decimal?  ScheduleLmt { get; set; }
        
        /// <summary>
        /// 当前纬度
        /// </summary>
        System.String  CurentLat { get; set; }
        
        /// <summary>
        /// 当前经度
        /// </summary>
        System.String  CurentLng { get; set; }
        
        /// <summary>
        /// 距中心点距离
        /// </summary>
        System.Decimal?  DistanceToAim { get; set; }
        
        /// <summary>
        /// Wifi打卡时是否有效
        /// </summary>
        Enumerator.emYesOrNo?  RecordIsEffective { get; set; }
        
        /// <summary>
        /// 是否外勤打卡
        /// </summary>
        Enumerator.emYesOrNo  IsGooutWRecord { get; set; }
        
        /// <summary>
        /// 外出时长
        /// </summary>
        System.Decimal?  Hours { get; set; }

        /// <summary>
        /// 排班
        /// </summary>
        System.String ScheduleCode { get; set; }

        /// <summary>
        /// 排班经纬度行号
        /// </summary>
        System.Int32? ExtraLongLatLineNum { get; set; }

        /// <summary>
        /// 是否餐补
        /// </summary>
        Enumerator.emYesOrNo IsMealAllowance { get; set; }

        ///// <summary>
        ///// 是否居家
        ///// </summary>
        //Enumerator.emYesOrNo IsHomeOffice { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}