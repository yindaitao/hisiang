using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目里程碑
    /// </summary>
    public class ProjectMilestone : BusinessObjectBase, IProjectMilestone
    {
        /// <summary>
        /// 项目里程碑
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ProjectMilestone")]
        public override string TableName
        {
            get { return "ProjectMilestone"; }
        }
        #region properties
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String), IsPrimary = true)]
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
        /// 代码
        /// </summary>
        [PropertyMapping(FieldName = "PrjCode", DbType = typeof(String), IsUnionKey = true)]
        public System.String PrjCode
        {
            get { return this.GetPropertyValue<System.String>("PrjCode"); }
            set { this.SetPropertyValue<System.String>("PrjCode", value); }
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
        /// 责任人Id
        /// </summary>
        [PropertyMapping(FieldName = "OwnerId", DbType = typeof(Int32))]
        public System.Int32? OwnerId
        {
            get { return this.GetPropertyValue<System.Int32?>("OwnerId"); }
            set { this.SetPropertyValue<System.Int32?>("OwnerId", value); }
        }
        
        /// <summary>
        /// 责任人姓名
        /// </summary>
        [PropertyMapping(FieldName = "OwnerName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "OwnerId", RightField = "UserId")]
        public System.String OwnerName
        {
            get { return this.GetPropertyValue<System.String>("OwnerName"); }
            set { this.SetPropertyValue<System.String>("OwnerName", value); }
        }
        
        /// <summary>
        /// 节点主题
        /// </summary>
        [PropertyMapping(FieldName = "Subject", DbType = typeof(String))]
        public System.String Subject
        {
            get { return this.GetPropertyValue<System.String>("Subject"); }
            set { this.SetPropertyValue<System.String>("Subject", value); }
        }
        
        /// <summary>
        /// 内容
        /// </summary>
        [PropertyMapping(FieldName = "content", DbType = typeof(String))]
        public System.String content
        {
            get { return this.GetPropertyValue<System.String>("content"); }
            set { this.SetPropertyValue<System.String>("content", value); }
        }
        
        /// <summary>
        /// 预计启动日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EstartDate", DbType = typeof(DateTime))]
        public System.DateTime? EstartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("EstartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("EstartDate", value); }
        }
        
        /// <summary>
        /// 要求结束时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EEndDate", DbType = typeof(DateTime))]
        public System.DateTime? EEndDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("EEndDate"); }
            set { this.SetPropertyValue<System.DateTime?>("EEndDate", value); }
        }
        
        /// <summary>
        /// 实际启动日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "AStartDate", DbType = typeof(DateTime))]
        public System.DateTime? AStartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("AStartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("AStartDate", value); }
        }
        
        /// <summary>
        /// 实际结束时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "AEndDate", DbType = typeof(DateTime))]
        public System.DateTime? AEndDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("AEndDate"); }
            set { this.SetPropertyValue<System.DateTime?>("AEndDate", value); }
        }
        
        /// <summary>
        /// 项目状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "NodeStatus", DbType = typeof(String))]
        public Enumerator.emNodeStatus? NodeStatus
        {
            get { return this.GetPropertyValue<Enumerator.emNodeStatus?>("NodeStatus"); }
            set { this.SetPropertyValue<Enumerator.emNodeStatus?>("NodeStatus", value); }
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
        /// 项目里程碑构造函数
        /// </summary>
        public ProjectMilestone()
        {
            
            this.ObjectType = "Project";
        }
    }
}
