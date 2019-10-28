using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 排班管理
    /// </summary>
    public class Schedule : BusinessObjectBase, ISchedule
    {
        /// <summary>
        /// 排班管理
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Schedule")]
        public override string TableName
        {
            get { return "Schedule"; }
        }
        #region properties
        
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
        [PropertyMapping(FieldName = "Activated", DbType = typeof(String), DefaultValue = "N")]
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
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "OrganizationCode", RightField = "Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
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
        [PropertyMapping(FieldName = "ScheduleCode", DbType = typeof(String), IsPrimary = true)]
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
        /// 第一段最早上班时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "FirstEarliestOnTime", DbType = typeof(DateTime))]
        public System.DateTime? FirstEarliestOnTime
        {
            get { return this.GetPropertyValue<System.DateTime?>("FirstEarliestOnTime"); }
            set { this.SetPropertyValue<System.DateTime?>("FirstEarliestOnTime", value); }
        }
        
        /// <summary>
        /// 第一段标准上班时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "FirstOnTime", DbType = typeof(DateTime))]
        public System.DateTime? FirstOnTime
        {
            get { return this.GetPropertyValue<System.DateTime?>("FirstOnTime"); }
            set { this.SetPropertyValue<System.DateTime?>("FirstOnTime", value); }
        }
        
        /// <summary>
        /// 第一段最晚上班时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "FirstLatestOnTime", DbType = typeof(DateTime))]
        public System.DateTime? FirstLatestOnTime
        {
            get { return this.GetPropertyValue<System.DateTime?>("FirstLatestOnTime"); }
            set { this.SetPropertyValue<System.DateTime?>("FirstLatestOnTime", value); }
        }
        
        /// <summary>
        /// 第一段标准下班时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "FirstOffTime", DbType = typeof(DateTime))]
        public System.DateTime? FirstOffTime
        {
            get { return this.GetPropertyValue<System.DateTime?>("FirstOffTime"); }
            set { this.SetPropertyValue<System.DateTime?>("FirstOffTime", value); }
        }
        
        /// <summary>
        /// 第二段标准上班时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "SecondOnTime", DbType = typeof(DateTime))]
        public System.DateTime? SecondOnTime
        {
            get { return this.GetPropertyValue<System.DateTime?>("SecondOnTime"); }
            set { this.SetPropertyValue<System.DateTime?>("SecondOnTime", value); }
        }
        
        /// <summary>
        /// 第二段最早下班时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "SecondEarliestOffTime", DbType = typeof(DateTime))]
        public System.DateTime? SecondEarliestOffTime
        {
            get { return this.GetPropertyValue<System.DateTime?>("SecondEarliestOffTime"); }
            set { this.SetPropertyValue<System.DateTime?>("SecondEarliestOffTime", value); }
        }
        
        /// <summary>
        /// 第二段标准下班时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "SecondOffTime", DbType = typeof(DateTime))]
        public System.DateTime? SecondOffTime
        {
            get { return this.GetPropertyValue<System.DateTime?>("SecondOffTime"); }
            set { this.SetPropertyValue<System.DateTime?>("SecondOffTime", value); }
        }
        
        /// <summary>
        /// 第二段最晚下班时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "SecondLatestOffTime", DbType = typeof(DateTime))]
        public System.DateTime? SecondLatestOffTime
        {
            get { return this.GetPropertyValue<System.DateTime?>("SecondLatestOffTime"); }
            set { this.SetPropertyValue<System.DateTime?>("SecondLatestOffTime", value); }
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
        /// 排班管理-人员集合
        /// </summary>
        private IScheduleLines _ScheduleLines;
        /// <summary>
        /// 排班管理-人员集合
        /// </summary>
        public IScheduleLines ScheduleLines { get { return _ScheduleLines; } }
        
        #endregion
        /// <summary>
        /// 排班管理构造函数
        /// </summary>
        public Schedule()
        {
            
            _ScheduleLines = new ScheduleLines(this);            
            base.SetPropertyValue<IScheduleLines>("ScheduleLines", _ScheduleLines);
            
            this.ObjectType = "Schedule";
        }
    }
}
