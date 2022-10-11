using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 考勤表
    /// </summary>
    public class AttendanceRecord : BusinessObjectBase, IAttendanceRecord
    {
        /// <summary>
        /// 考勤表
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "AttendanceRecord")]
        public override string TableName
        {
            get { return "AttendanceRecord"; }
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
        /// 单据编码
        /// </summary>
        [PropertyMapping(FieldName = "DocNum", DbType = typeof(String))]
        public System.String DocNum
        {
            get { return this.GetPropertyValue<System.String>("DocNum"); }
            set { this.SetPropertyValue<System.String>("DocNum", value); }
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
        /// 创建人Id
        /// </summary>
        [PropertyMapping(FieldName = "CreatorId", DbType = typeof(Int32))]
        public System.Int32 CreatorId
        {
            get { return this.GetPropertyValue<System.Int32>("CreatorId"); }
            set { this.SetPropertyValue<System.Int32>("CreatorId", value); }
        }
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        [PropertyMapping(FieldName = "Creator", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "CreatorId", RightField = "UserId")]
        public System.String Creator
        {
            get { return this.GetPropertyValue<System.String>("Creator"); }
            set { this.SetPropertyValue<System.String>("Creator", value); }
        }
        
        /// <summary>
        /// 创建时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "CreateDate", DbType = typeof(DateTime))]
        public System.DateTime CreateDate
        {
            get { return this.GetPropertyValue<System.DateTime>("CreateDate"); }
            set { this.SetPropertyValue<System.DateTime>("CreateDate", value); }
        }
        
        /// <summary>
        /// 更新人Id
        /// </summary>
        [PropertyMapping(FieldName = "UpdatorId", DbType = typeof(Int32))]
        public System.Int32? UpdatorId
        {
            get { return this.GetPropertyValue<System.Int32?>("UpdatorId"); }
            set { this.SetPropertyValue<System.Int32?>("UpdatorId", value); }
        }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        [PropertyMapping(FieldName = "Updator", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "UpdatorId", RightField = "UserId")]
        public System.String Updator
        {
            get { return this.GetPropertyValue<System.String>("Updator"); }
            set { this.SetPropertyValue<System.String>("Updator", value); }
        }
        
        /// <summary>
        /// 更新时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "UpdateDate", DbType = typeof(DateTime))]
        public System.DateTime? UpdateDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("UpdateDate"); }
            set { this.SetPropertyValue<System.DateTime?>("UpdateDate", value); }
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
        /// 单据状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DocStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emDocStatus DocStatus
        {
            get { return this.GetPropertyValue<Enumerator.emDocStatus>("DocStatus"); }
            set { this.SetPropertyValue<Enumerator.emDocStatus>("DocStatus", value); }
        }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String))]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        [PropertyMapping(FieldName = "CompanyName", DbType = typeof(String), IsLink = true, LinkTable = "Company", ShowField = "CompanyName", LeftField = "CompanyId", RightField = "CompanyId")]
        public System.String CompanyName
        {
            get { return this.GetPropertyValue<System.String>("CompanyName"); }
            set { this.SetPropertyValue<System.String>("CompanyName", value); }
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
        /// 工号
        /// </summary>
        [PropertyMapping(FieldName = "EmployeeId", DbType = typeof(String))]
        public System.String EmployeeId
        {
            get { return this.GetPropertyValue<System.String>("EmployeeId"); }
            set { this.SetPropertyValue<System.String>("EmployeeId", value); }
        }

        /// <summary>
        /// 员工
        /// </summary>
        [PropertyMapping(FieldName = "EmployeeName", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "EmployeeName", LeftField = "EmployeeId", RightField = "EmployeeId")]
        public System.String EmployeeName
        {
            get { return this.GetPropertyValue<System.String>("EmployeeName"); }
            set { this.SetPropertyValue<System.String>("EmployeeName", value); }
        }

        /// <summary>
        /// 记账公司编号
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyId", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "InvCompanyId", LeftField = "UserId", RightField = "UserId")]
        public System.String InvCompanyId
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyId"); }
            set { this.SetPropertyValue<System.String>("InvCompanyId", value); }
        }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyName", DbType = typeof(String), IsLink = true, LinkTable = "AccountingCompany", ShowField = "ACName", LeftField = "InvCompanyId", RightField = "ACCode")]
        public System.String InvCompanyName
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyName"); }
            set { this.SetPropertyValue<System.String>("InvCompanyName", value); }
        }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        [PropertyMapping(FieldName = "InvOrganizationCode", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "OrganizationCode", LeftField = "UserId", RightField = "UserId")]
        public System.String InvOrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("InvOrganizationCode"); }
            set { this.SetPropertyValue<System.String>("InvOrganizationCode", value); }
        }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        [PropertyMapping(FieldName = "InvOrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "CompanyId,InvOrganizationCode", RightField = "CompanyId,Code")]
        public System.String InvOrganizationName
        {
            get { return this.GetPropertyValue<System.String>("InvOrganizationName"); }
            set { this.SetPropertyValue<System.String>("InvOrganizationName", value); }
        }
        
        /// <summary>
        /// 考勤月份
        /// </summary>
        [PropertyMapping(FieldName = "ARDate", DbType = typeof(String))]
        public System.String ARDate
        {
            get { return this.GetPropertyValue<System.String>("ARDate"); }
            set { this.SetPropertyValue<System.String>("ARDate", value); }
        }
        
        /// <summary>
        /// 是否发送用户
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsSendToUser", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsSendToUser
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsSendToUser"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsSendToUser", value); }
        }
        
        /// <summary>
        /// 是否存档
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsKeepOnFiles", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsKeepOnFiles
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsKeepOnFiles"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsKeepOnFiles", value); }
        }
        
        /// <summary>
        /// 发送次数
        /// </summary>
        [PropertyMapping(FieldName = "SendCount", DbType = typeof(Int32), DefaultValue = "0")]
        public System.Int32 SendCount
        {
            get { return this.GetPropertyValue<System.Int32>("SendCount"); }
            set { this.SetPropertyValue<System.Int32>("SendCount", value); }
        }
        
        /// <summary>
        /// 用户是否确认
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsConfirm", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsConfirm
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsConfirm"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsConfirm", value); }
        }
        
        /// <summary>
        /// 用户确认状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ApproveStatus", DbType = typeof(String), DefaultValue = "P")]
        public Enumerator.emApproveStatus ApproveStatus
        {
            get { return this.GetPropertyValue<Enumerator.emApproveStatus>("ApproveStatus"); }
            set { this.SetPropertyValue<Enumerator.emApproveStatus>("ApproveStatus", value); }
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
        /// 正常班延时餐补(次数)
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
        /// 周末加班餐补(次数)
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
        /// 节假日加班餐补(次数)
        /// </summary>
        [PropertyMapping(FieldName = "HExtraWorkMeal", DbType = typeof(Decimal))]
        public System.Decimal? HExtraWorkMeal
        {
            get { return this.GetPropertyValue<System.Decimal?>("HExtraWorkMeal"); }
            set { this.SetPropertyValue<System.Decimal?>("HExtraWorkMeal", value); }
        }
        
        /// <summary>
        /// 餐补（次数）
        /// </summary>
        [PropertyMapping(FieldName = "Meals", DbType = typeof(Decimal))]
        public System.Decimal? Meals
        {
            get { return this.GetPropertyValue<System.Decimal?>("Meals"); }
            set { this.SetPropertyValue<System.Decimal?>("Meals", value); }
        }
        
        /// <summary>
        /// 数据来源
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DataSourceFrom", DbType = typeof(String), DefaultValue = "A")]
        public Enumerator.emDataSourceFrom DataSourceFrom
        {
            get { return this.GetPropertyValue<Enumerator.emDataSourceFrom>("DataSourceFrom"); }
            set { this.SetPropertyValue<Enumerator.emDataSourceFrom>("DataSourceFrom", value); }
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
        /// 选择查询类型[1:汇总,2:明细]
        /// </summary>
        [PropertyMapping(FieldName = "SelectType", DbType = typeof(String), IsVirtual = true)]
        public System.String SelectType
        {
            get { return this.GetPropertyValue<System.String>("SelectType"); }
            set { this.SetPropertyValue<System.String>("SelectType", value); }
        }
        
        /// <summary>
        /// 选择代码
        /// </summary>
        [PropertyMapping(FieldName = "SelectOrgCode", DbType = typeof(String), IsVirtual = true)]
        public System.String SelectOrgCode
        {
            get { return this.GetPropertyValue<System.String>("SelectOrgCode"); }
            set { this.SetPropertyValue<System.String>("SelectOrgCode", value); }
        }
        
        /// <summary>
        /// 选择名称
        /// </summary>
        [PropertyMapping(FieldName = "SelectOrgName", DbType = typeof(String), IsVirtual = true)]
        public System.String SelectOrgName
        {
            get { return this.GetPropertyValue<System.String>("SelectOrgName"); }
            set { this.SetPropertyValue<System.String>("SelectOrgName", value); }
        }
        
        /// <summary>
        /// 选择类型[公司、部门、人员]
        /// </summary>
        [PropertyMapping(FieldName = "SelectOrgType", DbType = typeof(String), IsVirtual = true)]
        public System.String SelectOrgType
        {
            get { return this.GetPropertyValue<System.String>("SelectOrgType"); }
            set { this.SetPropertyValue<System.String>("SelectOrgType", value); }
        }
        
        /// <summary>
        /// 选择日期
        /// </summary>
        [PropertyMapping(FieldName = "SelectDate", DbType = typeof(String), IsVirtual = true)]
        public System.String SelectDate
        {
            get { return this.GetPropertyValue<System.String>("SelectDate"); }
            set { this.SetPropertyValue<System.String>("SelectDate", value); }
        }
        
        /// <summary>
        /// 考勤参数1
        /// </summary>
        [PropertyMapping(FieldName = "ref1", DbType = typeof(Decimal))]
        public System.Decimal? ref1
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref1"); }
            set { this.SetPropertyValue<System.Decimal?>("ref1", value); }
        }
        
        /// <summary>
        /// 考勤参数2
        /// </summary>
        [PropertyMapping(FieldName = "ref2", DbType = typeof(Decimal))]
        public System.Decimal? ref2
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref2"); }
            set { this.SetPropertyValue<System.Decimal?>("ref2", value); }
        }
        
        /// <summary>
        /// 考勤参数3
        /// </summary>
        [PropertyMapping(FieldName = "ref3", DbType = typeof(Decimal))]
        public System.Decimal? ref3
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref3"); }
            set { this.SetPropertyValue<System.Decimal?>("ref3", value); }
        }
        
        /// <summary>
        /// 考勤参数4
        /// </summary>
        [PropertyMapping(FieldName = "ref4", DbType = typeof(Decimal))]
        public System.Decimal? ref4
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref4"); }
            set { this.SetPropertyValue<System.Decimal?>("ref4", value); }
        }
        
        /// <summary>
        /// 考勤参数5
        /// </summary>
        [PropertyMapping(FieldName = "ref5", DbType = typeof(Decimal))]
        public System.Decimal? ref5
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref5"); }
            set { this.SetPropertyValue<System.Decimal?>("ref5", value); }
        }
        
        /// <summary>
        /// 考勤参数6
        /// </summary>
        [PropertyMapping(FieldName = "ref6", DbType = typeof(Decimal))]
        public System.Decimal? ref6
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref6"); }
            set { this.SetPropertyValue<System.Decimal?>("ref6", value); }
        }
        
        /// <summary>
        /// 考勤参数7
        /// </summary>
        [PropertyMapping(FieldName = "ref7", DbType = typeof(Decimal))]
        public System.Decimal? ref7
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref7"); }
            set { this.SetPropertyValue<System.Decimal?>("ref7", value); }
        }
        
        /// <summary>
        /// 考勤参数8
        /// </summary>
        [PropertyMapping(FieldName = "ref8", DbType = typeof(Decimal))]
        public System.Decimal? ref8
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref8"); }
            set { this.SetPropertyValue<System.Decimal?>("ref8", value); }
        }
        
        /// <summary>
        /// 考勤参数9
        /// </summary>
        [PropertyMapping(FieldName = "ref9", DbType = typeof(Decimal))]
        public System.Decimal? ref9
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref9"); }
            set { this.SetPropertyValue<System.Decimal?>("ref9", value); }
        }
        
        /// <summary>
        /// 考勤参数10
        /// </summary>
        [PropertyMapping(FieldName = "ref10", DbType = typeof(Decimal))]
        public System.Decimal? ref10
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref10"); }
            set { this.SetPropertyValue<System.Decimal?>("ref10", value); }
        }
        
        /// <summary>
        /// 考勤参数11
        /// </summary>
        [PropertyMapping(FieldName = "ref11", DbType = typeof(Decimal))]
        public System.Decimal? ref11
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref11"); }
            set { this.SetPropertyValue<System.Decimal?>("ref11", value); }
        }
        
        /// <summary>
        /// 考勤参数12
        /// </summary>
        [PropertyMapping(FieldName = "ref12", DbType = typeof(Decimal))]
        public System.Decimal? ref12
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref12"); }
            set { this.SetPropertyValue<System.Decimal?>("ref12", value); }
        }
        
        /// <summary>
        /// 考勤参数13
        /// </summary>
        [PropertyMapping(FieldName = "ref13", DbType = typeof(Decimal))]
        public System.Decimal? ref13
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref13"); }
            set { this.SetPropertyValue<System.Decimal?>("ref13", value); }
        }
        
        /// <summary>
        /// 考勤参数14
        /// </summary>
        [PropertyMapping(FieldName = "ref14", DbType = typeof(Decimal))]
        public System.Decimal? ref14
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref14"); }
            set { this.SetPropertyValue<System.Decimal?>("ref14", value); }
        }
        
        /// <summary>
        /// 考勤参数15
        /// </summary>
        [PropertyMapping(FieldName = "ref15", DbType = typeof(Decimal))]
        public System.Decimal? ref15
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref15"); }
            set { this.SetPropertyValue<System.Decimal?>("ref15", value); }
        }
        
        /// <summary>
        /// 考勤参数16
        /// </summary>
        [PropertyMapping(FieldName = "ref16", DbType = typeof(Decimal))]
        public System.Decimal? ref16
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref16"); }
            set { this.SetPropertyValue<System.Decimal?>("ref16", value); }
        }
        
        /// <summary>
        /// 考勤参数17
        /// </summary>
        [PropertyMapping(FieldName = "ref17", DbType = typeof(Decimal))]
        public System.Decimal? ref17
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref17"); }
            set { this.SetPropertyValue<System.Decimal?>("ref17", value); }
        }
        
        /// <summary>
        /// 考勤参数18
        /// </summary>
        [PropertyMapping(FieldName = "ref18", DbType = typeof(Decimal))]
        public System.Decimal? ref18
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref18"); }
            set { this.SetPropertyValue<System.Decimal?>("ref18", value); }
        }
        
        /// <summary>
        /// 考勤参数19
        /// </summary>
        [PropertyMapping(FieldName = "ref19", DbType = typeof(Decimal))]
        public System.Decimal? ref19
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref19"); }
            set { this.SetPropertyValue<System.Decimal?>("ref19", value); }
        }
        
        /// <summary>
        /// 考勤参数20
        /// </summary>
        [PropertyMapping(FieldName = "ref20", DbType = typeof(Decimal))]
        public System.Decimal? ref20
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref20"); }
            set { this.SetPropertyValue<System.Decimal?>("ref20", value); }
        }
        
        /// <summary>
        /// 考勤参数21
        /// </summary>
        [PropertyMapping(FieldName = "ref21", DbType = typeof(Decimal))]
        public System.Decimal? ref21
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref21"); }
            set { this.SetPropertyValue<System.Decimal?>("ref21", value); }
        }
        
        /// <summary>
        /// 考勤参数22
        /// </summary>
        [PropertyMapping(FieldName = "ref22", DbType = typeof(Decimal))]
        public System.Decimal? ref22
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref22"); }
            set { this.SetPropertyValue<System.Decimal?>("ref22", value); }
        }
        
        /// <summary>
        /// 考勤参数23
        /// </summary>
        [PropertyMapping(FieldName = "ref23", DbType = typeof(Decimal))]
        public System.Decimal? ref23
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref23"); }
            set { this.SetPropertyValue<System.Decimal?>("ref23", value); }
        }
        
        /// <summary>
        /// 考勤参数24
        /// </summary>
        [PropertyMapping(FieldName = "ref24", DbType = typeof(Decimal))]
        public System.Decimal? ref24
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref24"); }
            set { this.SetPropertyValue<System.Decimal?>("ref24", value); }
        }
        
        /// <summary>
        /// 考勤参数25
        /// </summary>
        [PropertyMapping(FieldName = "ref25", DbType = typeof(Decimal))]
        public System.Decimal? ref25
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref25"); }
            set { this.SetPropertyValue<System.Decimal?>("ref25", value); }
        }
        
        /// <summary>
        /// 考勤参数26
        /// </summary>
        [PropertyMapping(FieldName = "ref26", DbType = typeof(Decimal))]
        public System.Decimal? ref26
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref26"); }
            set { this.SetPropertyValue<System.Decimal?>("ref26", value); }
        }
        
        /// <summary>
        /// 考勤参数27
        /// </summary>
        [PropertyMapping(FieldName = "ref27", DbType = typeof(Decimal))]
        public System.Decimal? ref27
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref27"); }
            set { this.SetPropertyValue<System.Decimal?>("ref27", value); }
        }
        
        /// <summary>
        /// 考勤参数28
        /// </summary>
        [PropertyMapping(FieldName = "ref28", DbType = typeof(Decimal))]
        public System.Decimal? ref28
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref28"); }
            set { this.SetPropertyValue<System.Decimal?>("ref28", value); }
        }
        
        /// <summary>
        /// 考勤参数29
        /// </summary>
        [PropertyMapping(FieldName = "ref29", DbType = typeof(Decimal))]
        public System.Decimal? ref29
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref29"); }
            set { this.SetPropertyValue<System.Decimal?>("ref29", value); }
        }
        
        /// <summary>
        /// 考勤参数30
        /// </summary>
        [PropertyMapping(FieldName = "ref30", DbType = typeof(Decimal))]
        public System.Decimal? ref30
        {
            get { return this.GetPropertyValue<System.Decimal?>("ref30"); }
            set { this.SetPropertyValue<System.Decimal?>("ref30", value); }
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
        
        /// <summary>
        /// 考勤表-汇总集合
        /// </summary>
        private IAttendanceRecordTotalLines _AttendanceRecordTotalLines;
        /// <summary>
        /// 考勤表-汇总集合
        /// </summary>
        public IAttendanceRecordTotalLines AttendanceRecordTotalLines { get { return _AttendanceRecordTotalLines; } }
        
        /// <summary>
        /// 考勤表-明细集合
        /// </summary>
        private IAttendanceRecordDetailLines _AttendanceRecordDetailLines;
        /// <summary>
        /// 考勤表-明细集合
        /// </summary>
        public IAttendanceRecordDetailLines AttendanceRecordDetailLines { get { return _AttendanceRecordDetailLines; } }
        
        #endregion
        /// <summary>
        /// 考勤表构造函数
        /// </summary>
        public AttendanceRecord()
        {
            
            _AttendanceRecordTotalLines = new AttendanceRecordTotalLines(this);            
            base.SetPropertyValue<IAttendanceRecordTotalLines>("AttendanceRecordTotalLines", _AttendanceRecordTotalLines);
            
            _AttendanceRecordDetailLines = new AttendanceRecordDetailLines(this);            
            base.SetPropertyValue<IAttendanceRecordDetailLines>("AttendanceRecordDetailLines", _AttendanceRecordDetailLines);
            
            this.ObjectType = "AttendanceRecord";
        }
    }
}
