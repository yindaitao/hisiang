using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 商机内容
    /// </summary>
    public class CaseContent : BusinessObjectBase, ICaseContent
    {
        /// <summary>
        /// 商机内容
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "CaseContent")]
        public override string TableName
        {
            get { return "CaseContent"; }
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
        /// 销售方案编码
        /// </summary>
        [PropertyMapping(FieldName = "SolutionCode", DbType = typeof(String))]
        public System.String SolutionCode
        {
            get { return this.GetPropertyValue<System.String>("SolutionCode"); }
            set { this.SetPropertyValue<System.String>("SolutionCode", value); }
        }
        
        /// <summary>
        /// 父表行号
        /// </summary>
        [PropertyMapping(FieldName = "ParentLineNum", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 ParentLineNum
        {
            get { return this.GetPropertyValue<System.Int32>("ParentLineNum"); }
            set { this.SetPropertyValue<System.Int32>("ParentLineNum", value); }
        }
        
        /// <summary>
        /// 事项
        /// </summary>
        [PropertyMapping(FieldName = "Item", DbType = typeof(String))]
        public System.String Item
        {
            get { return this.GetPropertyValue<System.String>("Item"); }
            set { this.SetPropertyValue<System.String>("Item", value); }
        }
        
        /// <summary>
        /// 内容
        /// </summary>
        [PropertyMapping(FieldName = "Content", DbType = typeof(String))]
        public System.String Content
        {
            get { return this.GetPropertyValue<System.String>("Content"); }
            set { this.SetPropertyValue<System.String>("Content", value); }
        }
        
        /// <summary>
        /// 是否必做
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsToDo", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsToDo
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsToDo"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsToDo", value); }
        }
        
        /// <summary>
        /// 事件/活动类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "EventType", DbType = typeof(String))]
        public Enumerator.emEventType EventType
        {
            get { return this.GetPropertyValue<Enumerator.emEventType>("EventType"); }
            set { this.SetPropertyValue<Enumerator.emEventType>("EventType", value); }
        }
        
        /// <summary>
        /// 发生时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "RecordDate", DbType = typeof(DateTime))]
        public System.DateTime? RecordDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("RecordDate"); }
            set { this.SetPropertyValue<System.DateTime?>("RecordDate", value); }
        }
        
        /// <summary>
        /// 记录
        /// </summary>
        [PropertyMapping(FieldName = "ToDoContent", DbType = typeof(String))]
        public System.String ToDoContent
        {
            get { return this.GetPropertyValue<System.String>("ToDoContent"); }
            set { this.SetPropertyValue<System.String>("ToDoContent", value); }
        }
        
        /// <summary>
        /// 附件（文件、电话录音、内容图片）
        /// </summary>
        [PropertyMapping(FieldName = "Attachment", DbType = typeof(String))]
        public System.String Attachment
        {
            get { return this.GetPropertyValue<System.String>("Attachment"); }
            set { this.SetPropertyValue<System.String>("Attachment", value); }
        }
        
        /// <summary>
        /// 文件路径
        /// </summary>
        [PropertyMapping(FieldName = "FilePath", DbType = typeof(String))]
        public System.String FilePath
        {
            get { return this.GetPropertyValue<System.String>("FilePath"); }
            set { this.SetPropertyValue<System.String>("FilePath", value); }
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
        /// 商机内容构造函数
        /// </summary>
        public CaseContent()
        {
            
            this.ObjectType = "Case";
        }
    }
}
