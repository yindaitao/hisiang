using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批模板
    /// </summary>
    public class ApprovalTemplate : BusinessObjectBase, IApprovalTemplate
    {
        /// <summary>
        /// 审批模板
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "ApprovalTemplate")]
        public override string TableName
        {
            get { return "ApprovalTemplate"; }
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
        public MagicBoxEnumerator.emYesOrNo Activated
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Activated"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Activated", value); }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }

        /// <summary>
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "Code", DbType = typeof(String), IsPrimary = true)]
        public System.String Code
        {
            get { return this.GetPropertyValue<System.String>("Code"); }
            set { this.SetPropertyValue<System.String>("Code", value); }
        }

        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "Name", DbType = typeof(String))]
        public System.String Name
        {
            get { return this.GetPropertyValue<System.String>("Name"); }
            set { this.SetPropertyValue<System.String>("Name", value); }
        }

        /// <summary>
        /// 业务对象
        /// </summary>
        [PropertyMapping(FieldName = "BusinessType", DbType = typeof(String))]
        public System.String BusinessType
        {
            get { return this.GetPropertyValue<System.String>("BusinessType"); }
            set { this.SetPropertyValue<System.String>("BusinessType", value); }
        }

        /// <summary>
        /// 业务对象名称
        /// </summary>
        [PropertyMapping(FieldName = "BusinessTypeName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessObject", ShowField = "ObjectName", LeftField = "BusinessType", RightField = "ObjectCode")]
        public System.String BusinessTypeName
        {
            get { return this.GetPropertyValue<System.String>("BusinessTypeName"); }
            set { this.SetPropertyValue<System.String>("BusinessTypeName", value); }
        }

        /// <summary>
        /// 查询名称
        /// </summary>
        [PropertyMapping(FieldName = "QueryString", DbType = typeof(String))]
        public System.String QueryString
        {
            get { return this.GetPropertyValue<System.String>("QueryString"); }
            set { this.SetPropertyValue<System.String>("QueryString", value); }
        }

        /// <summary>
        /// 内外部类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DocType", DbType = typeof(String), DefaultValue = "I")]
        public MagicBoxEnumerator.emDocType DocType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emDocType>("DocType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emDocType>("DocType", value); }
        }

        /// <summary>
        /// 外部连接库名称
        /// </summary>
        [PropertyMapping(FieldName = "ExternalFileName", DbType = typeof(String))]
        public System.String ExternalFileName
        {
            get { return this.GetPropertyValue<System.String>("ExternalFileName"); }
            set { this.SetPropertyValue<System.String>("ExternalFileName", value); }
        }

        /// <summary>
        /// 外部连接库
        /// </summary>
        [PropertyMapping(FieldName = "ExternalDll", DbType = typeof(String))]
        public System.String ExternalDll
        {
            get { return this.GetPropertyValue<System.String>("ExternalDll"); }
            set { this.SetPropertyValue<System.String>("ExternalDll", value); }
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

        /// <summary>
        /// 审批模板-创建者集合
        /// </summary>
        private IApprovalTemplateOriginators _ApprovalTemplateOriginators;
        /// <summary>
        /// 审批模板-创建者集合
        /// </summary>
        public IApprovalTemplateOriginators ApprovalTemplateOriginators { get { return _ApprovalTemplateOriginators; } }

        /// <summary>
        /// 审批模板-阶段集合
        /// </summary>
        private IApprovalTemplateStages _ApprovalTemplateStages;
        /// <summary>
        /// 审批模板-阶段集合
        /// </summary>
        public IApprovalTemplateStages ApprovalTemplateStages { get { return _ApprovalTemplateStages; } }

        #endregion
        /// <summary>
        /// 审批模板构造函数
        /// </summary>
        public ApprovalTemplate()
        {

            _ApprovalTemplateOriginators = new ApprovalTemplateOriginators(this);
            base.SetPropertyValue<IApprovalTemplateOriginators>("ApprovalTemplateOriginators", _ApprovalTemplateOriginators);

            _ApprovalTemplateStages = new ApprovalTemplateStages(this);
            base.SetPropertyValue<IApprovalTemplateStages>("ApprovalTemplateStages", _ApprovalTemplateStages);

            this.ObjectType = "ApprovalTemplate";
        }
    }
}
