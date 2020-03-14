using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 警报消息
    /// </summary>
    public class MessageRecords : BusinessObjectBase, IMessageRecords
    {
        /// <summary>
        /// 警报消息
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "MessageRecords")]
        public override string TableName
        {
            get { return "MessageRecords"; }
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
        /// 可用
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Activated", DbType = typeof(String), DefaultValue = "Y")]
        public MagicBoxEnumerator.emYesOrNo Activated
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Activated"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Activated", value); }
        }
        
        /// <summary>
        /// 消息主题
        /// </summary>
        [PropertyMapping(FieldName = "Subject", DbType = typeof(String))]
        public System.String Subject
        {
            get { return this.GetPropertyValue<System.String>("Subject"); }
            set { this.SetPropertyValue<System.String>("Subject", value); }
        }
        
        /// <summary>
        /// 消息日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "MessageDate", DbType = typeof(DateTime))]
        public System.DateTime MessageDate
        {
            get { return this.GetPropertyValue<System.DateTime>("MessageDate"); }
            set { this.SetPropertyValue<System.DateTime>("MessageDate", value); }
        }
        
        /// <summary>
        /// 消息内容
        /// </summary>
        [PropertyMapping(FieldName = "Content", DbType = typeof(String))]
        public System.String Content
        {
            get { return this.GetPropertyValue<System.String>("Content"); }
            set { this.SetPropertyValue<System.String>("Content", value); }
        }
        
        /// <summary>
        /// 消息内容(显示内容)
        /// </summary>
        [PropertyMapping(FieldName = "ShowContent", DbType = typeof(String))]
        public System.String ShowContent
        {
            get { return this.GetPropertyValue<System.String>("ShowContent"); }
            set { this.SetPropertyValue<System.String>("ShowContent", value); }
        }
        
        /// <summary>
        /// 消息类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "MessageType", DbType = typeof(String))]
        public MagicBoxEnumerator.emMessageType MessageType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emMessageType>("MessageType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emMessageType>("MessageType", value); }
        }
        
        /// <summary>
        /// 目标单据号
        /// </summary>
        [PropertyMapping(FieldName = "TargetEntry", DbType = typeof(Int32))]
        public System.Int32? TargetEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("TargetEntry"); }
            set { this.SetPropertyValue<System.Int32?>("TargetEntry", value); }
        }
        
        /// <summary>
        /// 发件人
        /// </summary>
        [PropertyMapping(FieldName = "From", DbType = typeof(Int32))]
        public System.Int32? From
        {
            get { return this.GetPropertyValue<System.Int32?>("From"); }
            set { this.SetPropertyValue<System.Int32?>("From", value); }
        }
        
        /// <summary>
        /// 发件人名称
        /// </summary>
        [PropertyMapping(FieldName = "FromName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "From", RightField = "UserId")]
        public System.String FromName
        {
            get { return this.GetPropertyValue<System.String>("FromName"); }
            set { this.SetPropertyValue<System.String>("FromName", value); }
        }
        
        /// <summary>
        /// 收件人
        /// </summary>
        [PropertyMapping(FieldName = "To", DbType = typeof(Int32))]
        public System.Int32 To
        {
            get { return this.GetPropertyValue<System.Int32>("To"); }
            set { this.SetPropertyValue<System.Int32>("To", value); }
        }
        
        /// <summary>
        /// 发件人名称
        /// </summary>
        [PropertyMapping(FieldName = "ToName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "To", RightField = "UserId")]
        public System.String ToName
        {
            get { return this.GetPropertyValue<System.String>("ToName"); }
            set { this.SetPropertyValue<System.String>("ToName", value); }
        }
        
        /// <summary>
        /// 已读/已推送
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isRead", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isRead
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isRead"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isRead", value); }
        }
        
        /// <summary>
        /// 取消
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Canceled", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo Canceled
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Canceled"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Canceled", value); }
        }
        
        /// <summary>
        /// 关闭
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Closed", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo Closed
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Closed"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Closed", value); }
        }
        
        /// <summary>
        /// 单据状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DocStatus", DbType = typeof(String), DefaultValue = "O")]
        public MagicBoxEnumerator.emDocStatus DocStatus
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emDocStatus>("DocStatus"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emDocStatus>("DocStatus", value); }
        }
        
        /// <summary>
        /// 是否操作
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsAction", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo IsAction
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsAction"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsAction", value); }
        }
        
        /// <summary>
        /// 操作对象模块
        /// </summary>
        [PropertyMapping(FieldName = "ActionModel", DbType = typeof(String))]
        public System.String ActionModel
        {
            get { return this.GetPropertyValue<System.String>("ActionModel"); }
            set { this.SetPropertyValue<System.String>("ActionModel", value); }
        }
        
        /// <summary>
        /// UI状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        public MagicBoxEnumerator.emUIStatus UIStatus
        {
            get
            {
                var uistatus = MagicBoxEnumerator.emUIStatus.Original;
                switch ((this as IBusinessObjectStatus).Status)
                {
                    case emBusinessObjectStatus.Original:
                        uistatus = MagicBoxEnumerator.emUIStatus.Original;
                        break;
                    case emBusinessObjectStatus.New:
                        uistatus = MagicBoxEnumerator.emUIStatus.New;
                        break;
                    case emBusinessObjectStatus.Update:
                        uistatus = MagicBoxEnumerator.emUIStatus.Modify;
                        break;
                    case emBusinessObjectStatus.Delete:
                        uistatus = MagicBoxEnumerator.emUIStatus.Delete;
                        break;
                }
                return uistatus;
            }
            set
            {
                switch (value)
                {
                    case MagicBoxEnumerator.emUIStatus.New:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.New;
                        break;
                    case MagicBoxEnumerator.emUIStatus.Delete:
                        (this as IBusinessObjectBase).Delete();
                        break;
                    case MagicBoxEnumerator.emUIStatus.Modify:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
                        break;
                    case MagicBoxEnumerator.emUIStatus.Original:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.Original;
                        break;
                }
            }
        }
        #endregion
        #region Collection
        
        #endregion
        /// <summary>
        /// 警报消息构造函数
        /// </summary>
        public MessageRecords()
        {
            
            this.ObjectType = "MessageRecords";
        }
    }
}
