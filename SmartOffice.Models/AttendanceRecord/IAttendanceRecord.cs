using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 考勤表
    /// </summary>
    public interface IAttendanceRecord : IBusinessObjectBase , IDocument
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
        /// 员工Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 员工
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 工号
        /// </summary>
        System.String  EmployeeId { get; set; }
        
        /// <summary>
        /// 记账公司编号
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }
        
        /// <summary>
        /// 考勤月份
        /// </summary>
        System.String  ARDate { get; set; }
        
        /// <summary>
        /// 是否发送用户
        /// </summary>
        Enumerator.emYesOrNo  IsSendToUser { get; set; }
        
        /// <summary>
        /// 是否存档
        /// </summary>
        Enumerator.emYesOrNo  IsKeepOnFiles { get; set; }
        
        /// <summary>
        /// 发送次数
        /// </summary>
        System.Int32  SendCount { get; set; }
        
        /// <summary>
        /// 用户是否确认
        /// </summary>
        Enumerator.emYesOrNo  IsConfirm { get; set; }
        
        /// <summary>
        /// 用户确认状态
        /// </summary>
        Enumerator.emApproveStatus  ApproveStatus { get; set; }
        
        /// <summary>
        /// 考勤年份
        /// </summary>
        System.String  ARDateYear { get; set; }
        
        /// <summary>
        /// 考勤月份
        /// </summary>
        System.String  ARDateMonth { get; set; }
        
        /// <summary>
        /// 请假
        /// </summary>
        System.Decimal?  Leave { get; set; }
        
        /// <summary>
        /// 病假
        /// </summary>
        System.Decimal?  SickLeave { get; set; }
        
        /// <summary>
        /// 事假
        /// </summary>
        System.Decimal?  PersonalLeave { get; set; }
        
        /// <summary>
        /// 带薪假
        /// </summary>
        System.Decimal?  SalaryLeave { get; set; }
        
        /// <summary>
        /// 旷工
        /// </summary>
        System.Decimal?  Absence { get; set; }
        
        /// <summary>
        /// 迟到
        /// </summary>
        System.Decimal?  Late { get; set; }
        
        /// <summary>
        /// 早退
        /// </summary>
        System.Decimal?  Early { get; set; }
        
        /// <summary>
        /// 国内出差天数
        /// </summary>
        System.Decimal?  DomesticGooutDays { get; set; }
        
        /// <summary>
        /// 国外出差天数
        /// </summary>
        System.Decimal?  AbroadGooutDays { get; set; }
        
        /// <summary>
        /// 出差天数
        /// </summary>
        System.Decimal?  GooutDays { get; set; }
        
        /// <summary>
        /// 应出勤天数
        /// </summary>
        System.Decimal?  StandardAttendanceCount { get; set; }
        
        /// <summary>
        /// 实际勤天数
        /// </summary>
        System.Decimal?  ActualAttendanceCount { get; set; }
        
        /// <summary>
        /// 正常班延时(小时)
        /// </summary>
        System.Decimal?  GExtraWorkHours { get; set; }
        
        /// <summary>
        /// 正常班延时餐补(次数)
        /// </summary>
        System.Decimal?  GExtraWorkMeal { get; set; }
        
        /// <summary>
        /// 周末加班(小时)
        /// </summary>
        System.Decimal?  RExtraWorkHours { get; set; }
        
        /// <summary>
        /// 周末加班餐补(次数)
        /// </summary>
        System.Decimal?  RExtraWorkMeal { get; set; }
        
        /// <summary>
        /// 节假日加班(小时)
        /// </summary>
        System.Decimal?  HExtraWorkHours { get; set; }
        
        /// <summary>
        /// 节假日加班餐补(次数)
        /// </summary>
        System.Decimal?  HExtraWorkMeal { get; set; }
        
        /// <summary>
        /// 餐补（次数）
        /// </summary>
        System.Decimal?  Meals { get; set; }

        /// <summary>
        /// 补贴（次数）
        /// </summary>
        System.Decimal? OtherAllowance { get; set; }

        /// <summary>
        /// 数据来源
        /// </summary>
        Enumerator.emDataSourceFrom  DataSourceFrom { get; set; }
        
        /// <summary>
        /// 加班费用合计
        /// </summary>
        System.Decimal?  ExtraWorkTotalMeal { get; set; }
        /// <summary>
        /// 选择查询类型[1:汇总,2:明细]
        /// </summary>
        System.String  SelectType { get; set; }/// <summary>
        /// 选择代码
        /// </summary>
        System.String  SelectOrgCode { get; set; }/// <summary>
        /// 选择名称
        /// </summary>
        System.String  SelectOrgName { get; set; }/// <summary>
        /// 选择类型[公司、部门、人员]
        /// </summary>
        System.String  SelectOrgType { get; set; }/// <summary>
        /// 选择日期
        /// </summary>
        System.String  SelectDate { get; set; }
        #endregion
        #region Collection
		
        /// <summary>
        /// 考勤表-汇总集合
        /// </summary>
        IAttendanceRecordTotalLines AttendanceRecordTotalLines { get; }
		
        /// <summary>
        /// 考勤表-明细集合
        /// </summary>
        IAttendanceRecordDetailLines AttendanceRecordDetailLines { get; }
		
        #endregion
    }
}