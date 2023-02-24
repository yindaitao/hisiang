using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 考勤表-汇总
    /// </summary>
    public interface IAttendanceRecordTotalLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 在职离职
        /// </summary>
        Enumerator.emYesOrNo  IsOnJob { get; set; }
        
        /// <summary>
        /// 是否工作日
        /// </summary>
        Enumerator.emYesOrNo  IsWorkDate { get; set; }
        
        /// <summary>
        /// 工作日名称
        /// </summary>
        System.String  WorkDateText { get; set; }
        
        /// <summary>
        /// 上班打卡时间
        /// </summary>
        System.DateTime?  FirstCheckDate { get; set; }
        
        /// <summary>
        /// 下班打卡时间
        /// </summary>
        System.DateTime?  SecondCheckDate { get; set; }
        
        /// <summary>
        /// 员工Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 员工
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 考勤年份
        /// </summary>
        System.String  ARDateYear { get; set; }
        
        /// <summary>
        /// 考勤月份
        /// </summary>
        System.String  ARDateMonth { get; set; }
        
        /// <summary>
        /// 考勤年月
        /// </summary>
        System.String  ARDate { get; set; }
        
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
        /// 正常班延时(费用-元)
        /// </summary>
        System.Decimal?  GExtraWorkMeal { get; set; }
        
        /// <summary>
        /// 周末加班(小时)
        /// </summary>
        System.Decimal?  RExtraWorkHours { get; set; }
        
        /// <summary>
        /// 周末加班(费用-元)
        /// </summary>
        System.Decimal?  RExtraWorkMeal { get; set; }
        
        /// <summary>
        /// 节假日加班(小时)
        /// </summary>
        System.Decimal?  HExtraWorkHours { get; set; }
        
        /// <summary>
        /// 节假日加班(费用-元)
        /// </summary>
        System.Decimal?  HExtraWorkMeal { get; set; }
        
        /// <summary>
        /// 加班费用合计
        /// </summary>
        System.Decimal?  ExtraWorkTotalMeal { get; set; }

        /// <summary>
        /// 餐补
        /// </summary>
        System.Decimal? MealAllowance { get; set; }

        /// <summary>
        /// 补贴
        /// </summary>
        System.Decimal? OtherAllowance { get; set; }


        #endregion
        #region Collection

        #endregion
    }
}