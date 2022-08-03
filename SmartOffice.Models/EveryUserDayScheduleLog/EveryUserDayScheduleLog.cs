using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 每人每天排班日志
    /// </summary>
    public class EveryUserDayScheduleLog : BusinessObjectBase, IEveryUserDayScheduleLog
    {
        /// <summary>
        /// 每人每天排班日志
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "EveryUserDayScheduleLog")]
        public override string TableName
        {
            get { return "EveryUserDayScheduleLog"; }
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
        /// 可用
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Activated", DbType = typeof(String), DefaultValue = "Y")]
        public Enumerator.emYesOrNo Activated
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Activated"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Activated", value); }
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
        /// 部门代码
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationCode", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "OrganizationCode", LeftField = "CreatorId", RightField = "UserId")]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "CompanyId,OrganizationCode", RightField = "CompanyId,Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 排班编码
        /// </summary>
        [PropertyMapping(FieldName = "ScheduleCode", DbType = typeof(String))]
        public System.String ScheduleCode
        {
            get { return this.GetPropertyValue<System.String>("ScheduleCode"); }
            set { this.SetPropertyValue<System.String>("ScheduleCode", value); }
        }
        
        /// <summary>
        /// 排班名称
        /// </summary>
        [PropertyMapping(FieldName = "ScheduleName", DbType = typeof(String))]
        public System.String ScheduleName
        {
            get { return this.GetPropertyValue<System.String>("ScheduleName"); }
            set { this.SetPropertyValue<System.String>("ScheduleName", value); }
        }
        
        /// <summary>
        /// 排班生效日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "StartValidDate", DbType = typeof(DateTime))]
        public System.DateTime? StartValidDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("StartValidDate"); }
            set { this.SetPropertyValue<System.DateTime?>("StartValidDate", value); }
        }
        
        /// <summary>
        /// 排班结束日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EndValidDate", DbType = typeof(DateTime))]
        public System.DateTime? EndValidDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("EndValidDate"); }
            set { this.SetPropertyValue<System.DateTime?>("EndValidDate", value); }
        }
        
        /// <summary>
        /// 微信上班前提醒时间
        /// </summary>
        [PropertyMapping(FieldName = "BeforeWork", DbType = typeof(Int32))]
        public System.Int32? BeforeWork
        {
            get { return this.GetPropertyValue<System.Int32?>("BeforeWork"); }
            set { this.SetPropertyValue<System.Int32?>("BeforeWork", value); }
        }
        
        /// <summary>
        /// 微信下班后提醒时间
        /// </summary>
        [PropertyMapping(FieldName = "AfterWork", DbType = typeof(Int32))]
        public System.Int32? AfterWork
        {
            get { return this.GetPropertyValue<System.Int32?>("AfterWork"); }
            set { this.SetPropertyValue<System.Int32?>("AfterWork", value); }
        }
        
        /// <summary>
        /// 弹性工作制
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "WorkType", DbType = typeof(String), DefaultValue = "1")]
        public Enumerator.emWorkType WorkType
        {
            get { return this.GetPropertyValue<Enumerator.emWorkType>("WorkType"); }
            set { this.SetPropertyValue<Enumerator.emWorkType>("WorkType", value); }
        }
        
        /// <summary>
        /// 每天标准工时
        /// </summary>
        [PropertyMapping(FieldName = "Day", DbType = typeof(Decimal), DefaultValue = "8")]
        public System.Decimal Day
        {
            get { return this.GetPropertyValue<System.Decimal>("Day"); }
            set { this.SetPropertyValue<System.Decimal>("Day", value); }
        }
        
        /// <summary>
        /// 每周工作时间
        /// </summary>
        [PropertyMapping(FieldName = "Week", DbType = typeof(Decimal), DefaultValue = "5")]
        public System.Decimal Week
        {
            get { return this.GetPropertyValue<System.Decimal>("Week"); }
            set { this.SetPropertyValue<System.Decimal>("Week", value); }
        }
        
        /// <summary>
        /// 每月工作时间
        /// </summary>
        [PropertyMapping(FieldName = "Month", DbType = typeof(Decimal), DefaultValue = "21.75")]
        public System.Decimal Month
        {
            get { return this.GetPropertyValue<System.Decimal>("Month"); }
            set { this.SetPropertyValue<System.Decimal>("Month", value); }
        }
        
        /// <summary>
        /// 第一段最早上班时间
        /// </summary>
        [PropertyMapping(FieldName = "FirstEarliestOnTime", DbType = typeof(String))]
        public System.String FirstEarliestOnTime
        {
            get { return this.GetPropertyValue<System.String>("FirstEarliestOnTime"); }
            set { this.SetPropertyValue<System.String>("FirstEarliestOnTime", value); }
        }
        
        /// <summary>
        /// 第一段标准上班时间
        /// </summary>
        [PropertyMapping(FieldName = "FirstOnTime", DbType = typeof(String))]
        public System.String FirstOnTime
        {
            get { return this.GetPropertyValue<System.String>("FirstOnTime"); }
            set { this.SetPropertyValue<System.String>("FirstOnTime", value); }
        }
        
        /// <summary>
        /// 第一段最晚上班时间
        /// </summary>
        [PropertyMapping(FieldName = "FirstLatestOnTime", DbType = typeof(String))]
        public System.String FirstLatestOnTime
        {
            get { return this.GetPropertyValue<System.String>("FirstLatestOnTime"); }
            set { this.SetPropertyValue<System.String>("FirstLatestOnTime", value); }
        }
        
        /// <summary>
        /// 第一段标准下班时间
        /// </summary>
        [PropertyMapping(FieldName = "FirstOffTime", DbType = typeof(String))]
        public System.String FirstOffTime
        {
            get { return this.GetPropertyValue<System.String>("FirstOffTime"); }
            set { this.SetPropertyValue<System.String>("FirstOffTime", value); }
        }
        
        /// <summary>
        /// 第二段标准上班时间
        /// </summary>
        [PropertyMapping(FieldName = "SecondOnTime", DbType = typeof(String))]
        public System.String SecondOnTime
        {
            get { return this.GetPropertyValue<System.String>("SecondOnTime"); }
            set { this.SetPropertyValue<System.String>("SecondOnTime", value); }
        }
        
        /// <summary>
        /// 第二段最早下班时间
        /// </summary>
        [PropertyMapping(FieldName = "SecondEarliestOffTime", DbType = typeof(String))]
        public System.String SecondEarliestOffTime
        {
            get { return this.GetPropertyValue<System.String>("SecondEarliestOffTime"); }
            set { this.SetPropertyValue<System.String>("SecondEarliestOffTime", value); }
        }
        
        /// <summary>
        /// 第二段标准下班时间
        /// </summary>
        [PropertyMapping(FieldName = "SecondOffTime", DbType = typeof(String))]
        public System.String SecondOffTime
        {
            get { return this.GetPropertyValue<System.String>("SecondOffTime"); }
            set { this.SetPropertyValue<System.String>("SecondOffTime", value); }
        }
        
        /// <summary>
        /// 第二段最晚下班时间
        /// </summary>
        [PropertyMapping(FieldName = "SecondLatestOffTime", DbType = typeof(String))]
        public System.String SecondLatestOffTime
        {
            get { return this.GetPropertyValue<System.String>("SecondLatestOffTime"); }
            set { this.SetPropertyValue<System.String>("SecondLatestOffTime", value); }
        }
        
        /// <summary>
        /// 考勤依据
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "AttendanceAccording", DbType = typeof(String))]
        public Enumerator.emAttendanceAccording? AttendanceAccording
        {
            get { return this.GetPropertyValue<Enumerator.emAttendanceAccording?>("AttendanceAccording"); }
            set { this.SetPropertyValue<Enumerator.emAttendanceAccording?>("AttendanceAccording", value); }
        }
        
        /// <summary>
        /// WifiMac地址
        /// </summary>
        [PropertyMapping(FieldName = "WifiMac", DbType = typeof(String))]
        public System.String WifiMac
        {
            get { return this.GetPropertyValue<System.String>("WifiMac"); }
            set { this.SetPropertyValue<System.String>("WifiMac", value); }
        }
        
        /// <summary>
        /// 经度
        /// </summary>
        [PropertyMapping(FieldName = "Longitude", DbType = typeof(String))]
        public System.String Longitude
        {
            get { return this.GetPropertyValue<System.String>("Longitude"); }
            set { this.SetPropertyValue<System.String>("Longitude", value); }
        }
        
        /// <summary>
        /// 纬度
        /// </summary>
        [PropertyMapping(FieldName = "Latitude", DbType = typeof(String))]
        public System.String Latitude
        {
            get { return this.GetPropertyValue<System.String>("Latitude"); }
            set { this.SetPropertyValue<System.String>("Latitude", value); }
        }
        
        /// <summary>
        /// 限制半径
        /// </summary>
        [PropertyMapping(FieldName = "LimitRadius", DbType = typeof(Decimal))]
        public System.Decimal? LimitRadius
        {
            get { return this.GetPropertyValue<System.Decimal?>("LimitRadius"); }
            set { this.SetPropertyValue<System.Decimal?>("LimitRadius", value); }
        }
        
        /// <summary>
        /// 记录日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "ScheduleDate", DbType = typeof(DateTime))]
        public System.DateTime ScheduleDate
        {
            get { return this.GetPropertyValue<System.DateTime>("ScheduleDate"); }
            set { this.SetPropertyValue<System.DateTime>("ScheduleDate", value); }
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
        /// 每人每天排班日志构造函数
        /// </summary>
        public EveryUserDayScheduleLog()
        {
            
            this.ObjectType = "EveryUserDayScheduleLog";
        }
    }
}
