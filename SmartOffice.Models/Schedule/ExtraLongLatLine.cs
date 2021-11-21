using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 打卡位置
    /// </summary>
    public class ExtraLongLatLine : BusinessObjectBase, IExtraLongLatLine
    {
        /// <summary>
        /// 打卡位置
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ExtraLongLatLine")]
        public override string TableName
        {
            get { return "ExtraLongLatLine"; }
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
        /// WifiMac地址
        /// </summary>
        [PropertyMapping(FieldName = "WifiMac", DbType = typeof(String))]
        public System.String WifiMac
        {
            get { return this.GetPropertyValue<System.String>("WifiMac"); }
            set { this.SetPropertyValue<System.String>("WifiMac", value); }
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
        /// 打卡位置构造函数
        /// </summary>
        public ExtraLongLatLine()
        {
            
            this.ObjectType = "Schedule";
        }
    }
}
