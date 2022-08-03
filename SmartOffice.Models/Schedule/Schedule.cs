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
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "CompanyId,OrganizationCode", RightField = "CompanyId,Code")]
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
        [PropertyMapping(FieldName = "ScheduleCode", DbType = typeof(String), IsPrimary = true, IsAutoCode = true)]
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
        /// 打卡人员集合
        /// </summary>
        private IScheduleLines _ScheduleLines;
        /// <summary>
        /// 打卡人员集合
        /// </summary>
        public IScheduleLines ScheduleLines { get { return _ScheduleLines; } }
        
        /// <summary>
        /// 打卡位置集合
        /// </summary>
        private IExtraLongLatLines _ExtraLongLatLines;
        /// <summary>
        /// 打卡位置集合
        /// </summary>
        public IExtraLongLatLines ExtraLongLatLines { get { return _ExtraLongLatLines; } }
        
        /// <summary>
        /// 工作时间集合
        /// </summary>
        private IScheduleWorkLines _ScheduleWorkLines;
        /// <summary>
        /// 工作时间集合
        /// </summary>
        public IScheduleWorkLines ScheduleWorkLines { get { return _ScheduleWorkLines; } }
        
        #endregion
        /// <summary>
        /// 排班管理构造函数
        /// </summary>
        public Schedule()
        {
            
            _ScheduleLines = new ScheduleLines(this);            
            base.SetPropertyValue<IScheduleLines>("ScheduleLines", _ScheduleLines);
            
            _ExtraLongLatLines = new ExtraLongLatLines(this);            
            base.SetPropertyValue<IExtraLongLatLines>("ExtraLongLatLines", _ExtraLongLatLines);
            
            _ScheduleWorkLines = new ScheduleWorkLines(this);            
            base.SetPropertyValue<IScheduleWorkLines>("ScheduleWorkLines", _ScheduleWorkLines);
            
            this.ObjectType = "Schedule";
        }
    }
}
