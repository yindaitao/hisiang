using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目事件
    /// </summary>
    public class ProjectEvent : BusinessObjectBase, IProjectEvent
    {
        /// <summary>
        /// 项目事件
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ProjectEvent")]
        public override string TableName
        {
            get { return "ProjectEvent"; }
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
        /// 单据审批状态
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 项目编码
        /// </summary>
        [PropertyMapping(FieldName = "PrjCode", DbType = typeof(String))]
        public System.String PrjCode
        {
            get { return this.GetPropertyValue<System.String>("PrjCode"); }
            set { this.SetPropertyValue<System.String>("PrjCode", value); }
        }
        
        /// <summary>
        /// 项目名称
        /// </summary>
        [PropertyMapping(FieldName = "PrjName", DbType = typeof(String), IsLink = true, LinkTable = "Project", ShowField = "PrjName", LeftField = "PrjCode,CompanyId", RightField = "PrjCode,CompanyId")]
        public System.String PrjName
        {
            get { return this.GetPropertyValue<System.String>("PrjName"); }
            set { this.SetPropertyValue<System.String>("PrjName", value); }
        }
        
        /// <summary>
        /// 事件类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ProjectEventType", DbType = typeof(String))]
        public Enumerator.emProjectEventType ProjectEventType
        {
            get { return this.GetPropertyValue<Enumerator.emProjectEventType>("ProjectEventType"); }
            set { this.SetPropertyValue<Enumerator.emProjectEventType>("ProjectEventType", value); }
        }
        
        /// <summary>
        /// 原责任人Id
        /// </summary>
        [PropertyMapping(FieldName = "OldOwnerId", DbType = typeof(Int32))]
        public System.Int32? OldOwnerId
        {
            get { return this.GetPropertyValue<System.Int32?>("OldOwnerId"); }
            set { this.SetPropertyValue<System.Int32?>("OldOwnerId", value); }
        }
        
        /// <summary>
        /// 原责任人姓名
        /// </summary>
        [PropertyMapping(FieldName = "OldOwnerName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "OldOwnerId,CompanyId", RightField = "UserId,CompanyId")]
        public System.String OldOwnerName
        {
            get { return this.GetPropertyValue<System.String>("OldOwnerName"); }
            set { this.SetPropertyValue<System.String>("OldOwnerName", value); }
        }
        
        /// <summary>
        /// 原责任人Id
        /// </summary>
        [PropertyMapping(FieldName = "NewOwnerId", DbType = typeof(Int32))]
        public System.Int32? NewOwnerId
        {
            get { return this.GetPropertyValue<System.Int32?>("NewOwnerId"); }
            set { this.SetPropertyValue<System.Int32?>("NewOwnerId", value); }
        }
        
        /// <summary>
        /// 原责任人姓名
        /// </summary>
        [PropertyMapping(FieldName = "NewOwnerName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "NewOwnerId,CompanyId", RightField = "UserId,CompanyId")]
        public System.String NewOwnerName
        {
            get { return this.GetPropertyValue<System.String>("NewOwnerName"); }
            set { this.SetPropertyValue<System.String>("NewOwnerName", value); }
        }
        
        /// <summary>
        /// 成员Id
        /// </summary>
        [PropertyMapping(FieldName = "MemberId", DbType = typeof(Int32))]
        public System.Int32? MemberId
        {
            get { return this.GetPropertyValue<System.Int32?>("MemberId"); }
            set { this.SetPropertyValue<System.Int32?>("MemberId", value); }
        }
        
        /// <summary>
        /// 成员姓名
        /// </summary>
        [PropertyMapping(FieldName = "MemberName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "MemberId,CompanyId", RightField = "UserId,CompanyId")]
        public System.String MemberName
        {
            get { return this.GetPropertyValue<System.String>("MemberName"); }
            set { this.SetPropertyValue<System.String>("MemberName", value); }
        }
        
        /// <summary>
        /// 计划人天
        /// </summary>
        [PropertyMapping(FieldName = "Duration", DbType = typeof(Int32))]
        public System.Int32? Duration
        {
            get { return this.GetPropertyValue<System.Int32?>("Duration"); }
            set { this.SetPropertyValue<System.Int32?>("Duration", value); }
        }
        
        /// <summary>
        /// 开始时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "StartDate", DbType = typeof(DateTime))]
        public System.DateTime? StartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("StartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("StartDate", value); }
        }
        
        /// <summary>
        /// 结束时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EndDate", DbType = typeof(DateTime))]
        public System.DateTime? EndDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("EndDate"); }
            set { this.SetPropertyValue<System.DateTime?>("EndDate", value); }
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
        [PropertyMapping(FieldName = "Content", DbType = typeof(String))]
        public System.String Content
        {
            get { return this.GetPropertyValue<System.String>("Content"); }
            set { this.SetPropertyValue<System.String>("Content", value); }
        }
        
        /// <summary>
        /// 附件（文件、电话录音、内容图片）
        /// </summary>
        [PropertyMapping(FieldName = "Attachments", DbType = typeof(String))]
        public System.String Attachments
        {
            get { return this.GetPropertyValue<System.String>("Attachments"); }
            set { this.SetPropertyValue<System.String>("Attachments", value); }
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
        /// 项目事件构造函数
        /// </summary>
        public ProjectEvent()
        {
            
            this.ObjectType = "ProjectEvent";
        }
    }
}
