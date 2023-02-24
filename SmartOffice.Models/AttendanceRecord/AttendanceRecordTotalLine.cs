using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 考勤表-汇总
    /// </summary>
    public class AttendanceRecordTotalLine : BusinessObjectBase, IAttendanceRecordTotalLine
    {
        /// <summary>
        /// 考勤表-汇总
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "AttendanceRecordTotalLine")]
        public override string TableName
        {
            get { return "AttendanceRecordTotalLine"; }
        }
        #region properties
        
        /// <summary>
        /// 单据编号
        /// </summary>
        [PropertyMapping(FieldName = "DocEntry", DbType = typeof(Int32), IsPrimary = true)]
        public System.Int32 DocEntry
        {
            get { return this.GetPropertyValue<System.Int32>("DocEntry"); }
            set { this.SetPropertyValue<System.Int32>("DocEntry", value); }
        }
        
        /// <summary>
        /// 行号
        /// </summary>
        [PropertyMapping(FieldName = "LineNum", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 LineNum
        {
            get { return this.GetPropertyValue<System.Int32>("LineNum"); }
            set { this.SetPropertyValue<System.Int32>("LineNum", value); }
        }
        
        /// <summary>
        /// 对象
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String))]
        public System.String ObjectType
        {
            get { return this.GetPropertyValue<System.String>("ObjectType"); }
            set { this.SetPropertyValue<System.String>("ObjectType", value); }
        }
        
        /// <summary>
        /// 顺序号
        /// </summary>
        [PropertyMapping(FieldName = "VisOrder", DbType = typeof(Int32))]
        public System.Int32 VisibleOrder
        {
            get { return this.GetPropertyValue<System.Int32>("VisibleOrder"); }
            set { this.SetPropertyValue<System.Int32>("VisibleOrder", value); }
        }
        
        /// <summary>
        /// 数据版本
        /// </summary>
        [PropertyMapping(FieldName = "Version", DbType = typeof(Int32))]
        public System.Int32 Version
        {
            get { return this.GetPropertyValue<System.Int32>("Version"); }
            set { this.SetPropertyValue<System.Int32>("Version", value); }
        }
        
        /// <summary>
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 取消
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Canceled", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Canceled
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Canceled"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Canceled", value); }
        }
        
        /// <summary>
        /// 关闭
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Closed", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Closed
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Closed"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Closed", value); }
        }
        
        /// <summary>
        /// 行状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "LineStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emLineStatus LineStatus
        {
            get { return this.GetPropertyValue<Enumerator.emLineStatus>("LineStatus"); }
            set { this.SetPropertyValue<Enumerator.emLineStatus>("LineStatus", value); }
        }
        
        /// <summary>
        /// 在职离职
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsOnJob", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsOnJob
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsOnJob"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsOnJob", value); }
        }
        
        /// <summary>
        /// 是否工作日
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsWorkDate", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsWorkDate
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsWorkDate"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsWorkDate", value); }
        }
        
        /// <summary>
        /// 工作日名称
        /// </summary>
        [PropertyMapping(FieldName = "WorkDateText", DbType = typeof(String))]
        public System.String WorkDateText
        {
            get { return this.GetPropertyValue<System.String>("WorkDateText"); }
            set { this.SetPropertyValue<System.String>("WorkDateText", value); }
        }
        
        /// <summary>
        /// 上班打卡时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "FirstCheckDate", DbType = typeof(DateTime))]
        public System.DateTime? FirstCheckDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("FirstCheckDate"); }
            set { this.SetPropertyValue<System.DateTime?>("FirstCheckDate", value); }
        }
        
        /// <summary>
        /// 下班打卡时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "SecondCheckDate", DbType = typeof(DateTime))]
        public System.DateTime? SecondCheckDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("SecondCheckDate"); }
            set { this.SetPropertyValue<System.DateTime?>("SecondCheckDate", value); }
        }
        
        /// <summary>
        /// 员工Id
        /// </summary>
        [PropertyMapping(FieldName = "UserId", DbType = typeof(Int32))]
        public System.Int32 UserId
        {
            get { return this.GetPropertyValue<System.Int32>("UserId"); }
            set { this.SetPropertyValue<System.Int32>("UserId", value); }
        }
        
        /// <summary>
        /// 员工
        /// </summary>
        [PropertyMapping(FieldName = "UserName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "UserId", RightField = "UserId")]
        public System.String UserName
        {
            get { return this.GetPropertyValue<System.String>("UserName"); }
            set { this.SetPropertyValue<System.String>("UserName", value); }
        }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationCode", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "OrganizationCode", LeftField = "UserId", RightField = "UserId")]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "OrganizationCode", RightField = "Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
        }
        
        /// <summary>
        /// 考勤年份
        /// </summary>
        [PropertyMapping(FieldName = "ARDateYear", DbType = typeof(String))]
        public System.String ARDateYear
        {
            get { return this.GetPropertyValue<System.String>("ARDateYear"); }
            set { this.SetPropertyValue<System.String>("ARDateYear", value); }
        }
        
        /// <summary>
        /// 考勤月份
        /// </summary>
        [PropertyMapping(FieldName = "ARDateMonth", DbType = typeof(String))]
        public System.String ARDateMonth
        {
            get { return this.GetPropertyValue<System.String>("ARDateMonth"); }
            set { this.SetPropertyValue<System.String>("ARDateMonth", value); }
        }
        
        /// <summary>
        /// 考勤年月
        /// </summary>
        [PropertyMapping(FieldName = "ARDate", DbType = typeof(String))]
        public System.String ARDate
        {
            get { return this.GetPropertyValue<System.String>("ARDate"); }
            set { this.SetPropertyValue<System.String>("ARDate", value); }
        }
        
        /// <summary>
        /// 请假
        /// </summary>
        [PropertyMapping(FieldName = "Leave", DbType = typeof(Decimal))]
        public System.Decimal? Leave
        {
            get { return this.GetPropertyValue<System.Decimal?>("Leave"); }
            set { this.SetPropertyValue<System.Decimal?>("Leave", value); }
        }
        
        /// <summary>
        /// 病假
        /// </summary>
        [PropertyMapping(FieldName = "SickLeave", DbType = typeof(Decimal))]
        public System.Decimal? SickLeave
        {
            get { return this.GetPropertyValue<System.Decimal?>("SickLeave"); }
            set { this.SetPropertyValue<System.Decimal?>("SickLeave", value); }
        }
        
        /// <summary>
        /// 事假
        /// </summary>
        [PropertyMapping(FieldName = "PersonalLeave", DbType = typeof(Decimal))]
        public System.Decimal? PersonalLeave
        {
            get { return this.GetPropertyValue<System.Decimal?>("PersonalLeave"); }
            set { this.SetPropertyValue<System.Decimal?>("PersonalLeave", value); }
        }
        
        /// <summary>
        /// 带薪假
        /// </summary>
        [PropertyMapping(FieldName = "SalaryLeave", DbType = typeof(Decimal))]
        public System.Decimal? SalaryLeave
        {
            get { return this.GetPropertyValue<System.Decimal?>("SalaryLeave"); }
            set { this.SetPropertyValue<System.Decimal?>("SalaryLeave", value); }
        }
        
        /// <summary>
        /// 旷工
        /// </summary>
        [PropertyMapping(FieldName = "Absence", DbType = typeof(Decimal))]
        public System.Decimal? Absence
        {
            get { return this.GetPropertyValue<System.Decimal?>("Absence"); }
            set { this.SetPropertyValue<System.Decimal?>("Absence", value); }
        }
        
        /// <summary>
        /// 迟到
        /// </summary>
        [PropertyMapping(FieldName = "Late", DbType = typeof(Decimal))]
        public System.Decimal? Late
        {
            get { return this.GetPropertyValue<System.Decimal?>("Late"); }
            set { this.SetPropertyValue<System.Decimal?>("Late", value); }
        }
        
        /// <summary>
        /// 早退
        /// </summary>
        [PropertyMapping(FieldName = "Early", DbType = typeof(Decimal))]
        public System.Decimal? Early
        {
            get { return this.GetPropertyValue<System.Decimal?>("Early"); }
            set { this.SetPropertyValue<System.Decimal?>("Early", value); }
        }
        
        /// <summary>
        /// 国内出差天数
        /// </summary>
        [PropertyMapping(FieldName = "DomesticGooutDays", DbType = typeof(Decimal))]
        public System.Decimal? DomesticGooutDays
        {
            get { return this.GetPropertyValue<System.Decimal?>("DomesticGooutDays"); }
            set { this.SetPropertyValue<System.Decimal?>("DomesticGooutDays", value); }
        }
        
        /// <summary>
        /// 国外出差天数
        /// </summary>
        [PropertyMapping(FieldName = "AbroadGooutDays", DbType = typeof(Decimal))]
        public System.Decimal? AbroadGooutDays
        {
            get { return this.GetPropertyValue<System.Decimal?>("AbroadGooutDays"); }
            set { this.SetPropertyValue<System.Decimal?>("AbroadGooutDays", value); }
        }
        
        /// <summary>
        /// 出差天数
        /// </summary>
        [PropertyMapping(FieldName = "GooutDays", DbType = typeof(Decimal))]
        public System.Decimal? GooutDays
        {
            get { return this.GetPropertyValue<System.Decimal?>("GooutDays"); }
            set { this.SetPropertyValue<System.Decimal?>("GooutDays", value); }
        }
        
        /// <summary>
        /// 应出勤天数
        /// </summary>
        [PropertyMapping(FieldName = "StandardAttendanceCount", DbType = typeof(Decimal))]
        public System.Decimal? StandardAttendanceCount
        {
            get { return this.GetPropertyValue<System.Decimal?>("StandardAttendanceCount"); }
            set { this.SetPropertyValue<System.Decimal?>("StandardAttendanceCount", value); }
        }
        
        /// <summary>
        /// 实际勤天数
        /// </summary>
        [PropertyMapping(FieldName = "ActualAttendanceCount", DbType = typeof(Decimal))]
        public System.Decimal? ActualAttendanceCount
        {
            get { return this.GetPropertyValue<System.Decimal?>("ActualAttendanceCount"); }
            set { this.SetPropertyValue<System.Decimal?>("ActualAttendanceCount", value); }
        }
        
        /// <summary>
        /// 正常班延时(小时)
        /// </summary>
        [PropertyMapping(FieldName = "GExtraWorkHours", DbType = typeof(Decimal))]
        public System.Decimal? GExtraWorkHours
        {
            get { return this.GetPropertyValue<System.Decimal?>("GExtraWorkHours"); }
            set { this.SetPropertyValue<System.Decimal?>("GExtraWorkHours", value); }
        }
        
        /// <summary>
        /// 正常班延时(费用-元)
        /// </summary>
        [PropertyMapping(FieldName = "GExtraWorkMeal", DbType = typeof(Decimal))]
        public System.Decimal? GExtraWorkMeal
        {
            get { return this.GetPropertyValue<System.Decimal?>("GExtraWorkMeal"); }
            set { this.SetPropertyValue<System.Decimal?>("GExtraWorkMeal", value); }
        }
        
        /// <summary>
        /// 周末加班(小时)
        /// </summary>
        [PropertyMapping(FieldName = "RExtraWorkHours", DbType = typeof(Decimal))]
        public System.Decimal? RExtraWorkHours
        {
            get { return this.GetPropertyValue<System.Decimal?>("RExtraWorkHours"); }
            set { this.SetPropertyValue<System.Decimal?>("RExtraWorkHours", value); }
        }
        
        /// <summary>
        /// 周末加班(费用-元)
        /// </summary>
        [PropertyMapping(FieldName = "RExtraWorkMeal", DbType = typeof(Decimal))]
        public System.Decimal? RExtraWorkMeal
        {
            get { return this.GetPropertyValue<System.Decimal?>("RExtraWorkMeal"); }
            set { this.SetPropertyValue<System.Decimal?>("RExtraWorkMeal", value); }
        }
        
        /// <summary>
        /// 节假日加班(小时)
        /// </summary>
        [PropertyMapping(FieldName = "HExtraWorkHours", DbType = typeof(Decimal))]
        public System.Decimal? HExtraWorkHours
        {
            get { return this.GetPropertyValue<System.Decimal?>("HExtraWorkHours"); }
            set { this.SetPropertyValue<System.Decimal?>("HExtraWorkHours", value); }
        }
        
        /// <summary>
        /// 节假日加班(费用-元)
        /// </summary>
        [PropertyMapping(FieldName = "HExtraWorkMeal", DbType = typeof(Decimal))]
        public System.Decimal? HExtraWorkMeal
        {
            get { return this.GetPropertyValue<System.Decimal?>("HExtraWorkMeal"); }
            set { this.SetPropertyValue<System.Decimal?>("HExtraWorkMeal", value); }
        }
        
        /// <summary>
        /// 加班费用合计
        /// </summary>
        [PropertyMapping(FieldName = "ExtraWorkTotalMeal", DbType = typeof(Decimal))]
        public System.Decimal? ExtraWorkTotalMeal
        {
            get { return this.GetPropertyValue<System.Decimal?>("ExtraWorkTotalMeal"); }
            set { this.SetPropertyValue<System.Decimal?>("ExtraWorkTotalMeal", value); }
        }

        /// <summary>
        /// 餐补
        /// </summary>
        [PropertyMapping(FieldName = "MealAllowance", DbType = typeof(Decimal))]
        public System.Decimal? MealAllowance
        {
            get { return this.GetPropertyValue<System.Decimal?>("MealAllowance"); }
            set { this.SetPropertyValue<System.Decimal?>("MealAllowance", value); }
        }

        /// <summary>
        /// 补贴
        /// </summary>
        [PropertyMapping(FieldName = "OtherAllowance", DbType = typeof(Decimal))]
        public System.Decimal? OtherAllowance
        {
            get { return this.GetPropertyValue<System.Decimal?>("OtherAllowance"); }
            set { this.SetPropertyValue<System.Decimal?>("OtherAllowance", value); }
        }

        /// <summary>
        /// UI状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        public Enumerator.emUIStatus UIStatus
        {
            get
            {
                var uistatus = Enumerator.emUIStatus.Original;
                switch ((this as IBusinessObjectStatus).Status)
                {
                    case emBusinessObjectStatus.Original:
                        uistatus = Enumerator.emUIStatus.Original;
                        break;
                    case emBusinessObjectStatus.New:
                        uistatus = Enumerator.emUIStatus.New;
                        break;
                    case emBusinessObjectStatus.Update:
                        uistatus = Enumerator.emUIStatus.Modify;
                        break;
                    case emBusinessObjectStatus.Delete:
                        uistatus = Enumerator.emUIStatus.Delete;
                        break;
                }
                return uistatus;
            }
            set
            {
                switch (value)
                {
                    case Enumerator.emUIStatus.New:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.New;
                        break;
                    case Enumerator.emUIStatus.Delete:
                        (this as IBusinessObjectBase).Delete();
                        break;
                    case Enumerator.emUIStatus.Modify:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
                        break;
                    case Enumerator.emUIStatus.Original:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.Original;
                        break;
                }
            }
        }
        #endregion
        #region Collection
        
        #endregion
        /// <summary>
        /// 考勤表-汇总构造函数
        /// </summary>
        public AttendanceRecordTotalLine()
        {
            
            this.ObjectType = "AttendanceRecord";
        }
    }
}
