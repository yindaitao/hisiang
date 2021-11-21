using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 上班休息时间
    /// </summary>
    public class ScheduleRestLine : BusinessObjectBase, IScheduleRestLine
    {
        /// <summary>
        /// 上班休息时间
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ScheduleRestLine")]
        public override string TableName
        {
            get { return "ScheduleRestLine"; }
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
        /// 工作时间
        /// </summary>
        [PropertyMapping(FieldName = "ParentLineNum", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 ParentLineNum
        {
            get { return this.GetPropertyValue<System.Int32>("ParentLineNum"); }
            set { this.SetPropertyValue<System.Int32>("ParentLineNum", value); }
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
        /// 工作制
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "RestStartTimeType", DbType = typeof(String), DefaultValue = "1")]
        public Enumerator.emTimeType RestStartTimeType
        {
            get { return this.GetPropertyValue<Enumerator.emTimeType>("RestStartTimeType"); }
            set { this.SetPropertyValue<Enumerator.emTimeType>("RestStartTimeType", value); }
        }
        
        /// <summary>
        /// 开始时间
        /// </summary>
        [PropertyMapping(FieldName = "RestStartTime", DbType = typeof(String))]
        public System.String RestStartTime
        {
            get { return this.GetPropertyValue<System.String>("RestStartTime"); }
            set { this.SetPropertyValue<System.String>("RestStartTime", value); }
        }
        
        /// <summary>
        /// 工作制
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "RestEndTimeType", DbType = typeof(String), DefaultValue = "1")]
        public Enumerator.emTimeType RestEndTimeType
        {
            get { return this.GetPropertyValue<Enumerator.emTimeType>("RestEndTimeType"); }
            set { this.SetPropertyValue<Enumerator.emTimeType>("RestEndTimeType", value); }
        }
        
        /// <summary>
        /// 结束时间
        /// </summary>
        [PropertyMapping(FieldName = "RestEndTime", DbType = typeof(String))]
        public System.String RestEndTime
        {
            get { return this.GetPropertyValue<System.String>("RestEndTime"); }
            set { this.SetPropertyValue<System.String>("RestEndTime", value); }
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
        /// 上班休息时间构造函数
        /// </summary>
        public ScheduleRestLine()
        {
            
            this.ObjectType = "Schedule";
        }
    }
}
