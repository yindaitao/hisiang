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
        System.Int32?  UserId { get; set; }
        
        /// <summary>
        /// 员工
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 工号
        /// </summary>
        System.String  EmployeeId { get; set; }

        /// <summary>
        /// 员工
        /// </summary>
        System.String EmployeeName { get; set; }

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
        /// <summary>
        /// 考勤参数1
        /// </summary>
        System.Decimal?  ref1 { get; set; }
        
        /// <summary>
        /// 考勤参数2
        /// </summary>
        System.Decimal?  ref2 { get; set; }
        
        /// <summary>
        /// 考勤参数3
        /// </summary>
        System.Decimal?  ref3 { get; set; }
        
        /// <summary>
        /// 考勤参数4
        /// </summary>
        System.Decimal?  ref4 { get; set; }
        
        /// <summary>
        /// 考勤参数5
        /// </summary>
        System.Decimal?  ref5 { get; set; }
        
        /// <summary>
        /// 考勤参数6
        /// </summary>
        System.Decimal?  ref6 { get; set; }
        
        /// <summary>
        /// 考勤参数7
        /// </summary>
        System.Decimal?  ref7 { get; set; }
        
        /// <summary>
        /// 考勤参数8
        /// </summary>
        System.Decimal?  ref8 { get; set; }
        
        /// <summary>
        /// 考勤参数9
        /// </summary>
        System.Decimal?  ref9 { get; set; }
        
        /// <summary>
        /// 考勤参数10
        /// </summary>
        System.Decimal?  ref10 { get; set; }
        
        /// <summary>
        /// 考勤参数11
        /// </summary>
        System.Decimal?  ref11 { get; set; }
        
        /// <summary>
        /// 考勤参数12
        /// </summary>
        System.Decimal?  ref12 { get; set; }
        
        /// <summary>
        /// 考勤参数13
        /// </summary>
        System.Decimal?  ref13 { get; set; }
        
        /// <summary>
        /// 考勤参数14
        /// </summary>
        System.Decimal?  ref14 { get; set; }
        
        /// <summary>
        /// 考勤参数15
        /// </summary>
        System.Decimal?  ref15 { get; set; }
        
        /// <summary>
        /// 考勤参数16
        /// </summary>
        System.Decimal?  ref16 { get; set; }
        
        /// <summary>
        /// 考勤参数17
        /// </summary>
        System.Decimal?  ref17 { get; set; }
        
        /// <summary>
        /// 考勤参数18
        /// </summary>
        System.Decimal?  ref18 { get; set; }
        
        /// <summary>
        /// 考勤参数19
        /// </summary>
        System.Decimal?  ref19 { get; set; }
        
        /// <summary>
        /// 考勤参数20
        /// </summary>
        System.Decimal?  ref20 { get; set; }
        
        /// <summary>
        /// 考勤参数21
        /// </summary>
        System.Decimal?  ref21 { get; set; }
        
        /// <summary>
        /// 考勤参数22
        /// </summary>
        System.Decimal?  ref22 { get; set; }
        
        /// <summary>
        /// 考勤参数23
        /// </summary>
        System.Decimal?  ref23 { get; set; }
        
        /// <summary>
        /// 考勤参数24
        /// </summary>
        System.Decimal?  ref24 { get; set; }
        
        /// <summary>
        /// 考勤参数25
        /// </summary>
        System.Decimal?  ref25 { get; set; }
        
        /// <summary>
        /// 考勤参数26
        /// </summary>
        System.Decimal?  ref26 { get; set; }
        
        /// <summary>
        /// 考勤参数27
        /// </summary>
        System.Decimal?  ref27 { get; set; }
        
        /// <summary>
        /// 考勤参数28
        /// </summary>
        System.Decimal?  ref28 { get; set; }
        
        /// <summary>
        /// 考勤参数29
        /// </summary>
        System.Decimal?  ref29 { get; set; }
        
        /// <summary>
        /// 考勤参数30
        /// </summary>
        System.Decimal?  ref30 { get; set; }
        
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