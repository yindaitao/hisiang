using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工作时间
    /// </summary>
    public class ScheduleWorkLine : BusinessObjectBase, IScheduleWorkLine
    {
        /// <summary>
        /// 工作时间
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ScheduleWorkLine")]
        public override string TableName
        {
            get { return "ScheduleWorkLine"; }
        }
        #region properties
        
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
        /// 行号
        /// </summary>
        [PropertyMapping(FieldName = "LineNum", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 LineNum
        {
            get { return this.GetPropertyValue<System.Int32>("LineNum"); }
            set { this.SetPropertyValue<System.Int32>("LineNum", value); }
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
        /// 对象
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String))]
        public System.String ObjectType
        {
            get { return this.GetPropertyValue<System.String>("ObjectType"); }
            set { this.SetPropertyValue<System.String>("ObjectType", value); }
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
        /// 工作日
        /// </summary>
        [PropertyMapping(FieldName = "WeekDay", DbType = typeof(Int32))]
        public System.Int32 WeekDay
        {
            get { return this.GetPropertyValue<System.Int32>("WeekDay"); }
            set { this.SetPropertyValue<System.Int32>("WeekDay", value); }
        }
        
        /// <summary>
        /// 弹性上下班
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Flexible", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Flexible
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Flexible"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Flexible", value); }
        }
        
        /// <summary>
        /// 上下班时间前后浮动
        /// </summary>
        [PropertyMapping(FieldName = "FlexibleTime", DbType = typeof(Int32))]
        public System.Int32 FlexibleTime
        {
            get { return this.GetPropertyValue<System.Int32>("FlexibleTime"); }
            set { this.SetPropertyValue<System.Int32>("FlexibleTime", value); }
        }
        
        /// <summary>
        /// 标准上班时间
        /// </summary>
        [PropertyMapping(FieldName = "WorkOnTime", DbType = typeof(String))]
        public System.String WorkOnTime
        {
            get { return this.GetPropertyValue<System.String>("WorkOnTime"); }
            set { this.SetPropertyValue<System.String>("WorkOnTime", value); }
        }
        
        /// <summary>
        /// 工作制
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "WorkTimeType", DbType = typeof(String), DefaultValue = "1")]
        public Enumerator.emTimeType WorkTimeType
        {
            get { return this.GetPropertyValue<Enumerator.emTimeType>("WorkTimeType"); }
            set { this.SetPropertyValue<Enumerator.emTimeType>("WorkTimeType", value); }
        }
        
        /// <summary>
        /// 标准下班时间
        /// </summary>
        [PropertyMapping(FieldName = "WorkOffTime", DbType = typeof(String))]
        public System.String WorkOffTime
        {
            get { return this.GetPropertyValue<System.String>("WorkOffTime"); }
            set { this.SetPropertyValue<System.String>("WorkOffTime", value); }
        }
        
        /// <summary>
        /// 最早打卡时间
        /// </summary>
        [PropertyMapping(FieldName = "EarliestCheckInTime", DbType = typeof(String))]
        public System.String EarliestCheckInTime
        {
            get { return this.GetPropertyValue<System.String>("EarliestCheckInTime"); }
            set { this.SetPropertyValue<System.String>("EarliestCheckInTime", value); }
        }
        
        /// <summary>
        /// 工作制
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "CheckInTimeType", DbType = typeof(String), DefaultValue = "1")]
        public Enumerator.emTimeType CheckInTimeType
        {
            get { return this.GetPropertyValue<Enumerator.emTimeType>("CheckInTimeType"); }
            set { this.SetPropertyValue<Enumerator.emTimeType>("CheckInTimeType", value); }
        }
        
        /// <summary>
        /// 最晚打卡时间
        /// </summary>
        [PropertyMapping(FieldName = "LatestCheckInTime", DbType = typeof(String))]
        public System.String LatestCheckInTime
        {
            get { return this.GetPropertyValue<System.String>("LatestCheckInTime"); }
            set { this.SetPropertyValue<System.String>("LatestCheckInTime", value); }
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
        /// 上班休息时间集合
        /// </summary>
        private IScheduleRestLines _ScheduleRestLines;
        /// <summary>
        /// 上班休息时间集合
        /// </summary>
        public IScheduleRestLines ScheduleRestLines { get { return _ScheduleRestLines; } }
        
        #endregion
        /// <summary>
        /// 工作时间构造函数
        /// </summary>
        public ScheduleWorkLine()
        {
            
            _ScheduleRestLines = new ScheduleRestLines(this);            
            base.SetPropertyValue<IScheduleRestLines>("ScheduleRestLines", _ScheduleRestLines);
            
            this.ObjectType = "Schedule";
        }
    }
}
