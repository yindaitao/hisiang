using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 业务伙伴
    /// </summary>
    public class BusinessPartner : BusinessObjectBase, IBusinessPartner
    {
        /// <summary>
        /// 业务伙伴
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "BusinessPartner")]
        public override string TableName
        {
            get { return "BusinessPartner"; }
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
        /// 记账公司Id
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyId", DbType = typeof(String))]
        public System.String InvCompanyId
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyId"); }
            set { this.SetPropertyValue<System.String>("InvCompanyId", value); }
        }

        /// <summary>
        /// 记账公司
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyName", DbType = typeof(String), IsLink = true, LinkTable = "AccountingCompany", ShowField = "ACName", LeftField = "InvCompanyId", RightField = "ACCode")]
        public System.String InvCompanyName
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyName"); }
            set { this.SetPropertyValue<System.String>("InvCompanyName", value); }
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
        /// 已使用
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Used", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Used
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Used"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Used", value); }
        }

        /// <summary>
        /// 业务伙伴类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "BPType", DbType = typeof(String), DefaultValue = "B")]
        public Enumerator.emBPType BPType
        {
            get { return this.GetPropertyValue<Enumerator.emBPType>("BPType"); }
            set { this.SetPropertyValue<Enumerator.emBPType>("BPType", value); }
        }

        /// <summary>
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "BPCode", DbType = typeof(String), IsPrimary = true)]
        public System.String BPCode
        {
            get { return this.GetPropertyValue<System.String>("BPCode"); }
            set { this.SetPropertyValue<System.String>("BPCode", value); }
        }
        
        /// <summary>
        /// 简码
        /// </summary>
        [PropertyMapping(FieldName = "ShortName", DbType = typeof(String))]
        public System.String ShortName
        {
            get { return this.GetPropertyValue<System.String>("ShortName"); }
            set { this.SetPropertyValue<System.String>("ShortName", value); }
        }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        [PropertyMapping(FieldName = "BPName", DbType = typeof(String))]
        public System.String BPName
        {
            get { return this.GetPropertyValue<System.String>("BPName"); }
            set { this.SetPropertyValue<System.String>("BPName", value); }
        }
        
        /// <summary>
        /// 注册地址
        /// </summary>
        [PropertyMapping(FieldName = "RegisterAddress", DbType = typeof(String))]
        public System.String RegisterAddress
        {
            get { return this.GetPropertyValue<System.String>("RegisterAddress"); }
            set { this.SetPropertyValue<System.String>("RegisterAddress", value); }
        }
        
        /// <summary>
        /// 办公地址
        /// </summary>
        [PropertyMapping(FieldName = "OfficeAddress", DbType = typeof(String))]
        public System.String OfficeAddress
        {
            get { return this.GetPropertyValue<System.String>("OfficeAddress"); }
            set { this.SetPropertyValue<System.String>("OfficeAddress", value); }
        }
        
        /// <summary>
        /// 公司电话
        /// </summary>
        [PropertyMapping(FieldName = "Phone", DbType = typeof(String))]
        public System.String Phone
        {
            get { return this.GetPropertyValue<System.String>("Phone"); }
            set { this.SetPropertyValue<System.String>("Phone", value); }
        }
        
        /// <summary>
        /// 公司税号
        /// </summary>
        [PropertyMapping(FieldName = "TaxNumber", DbType = typeof(String))]
        public System.String TaxNumber
        {
            get { return this.GetPropertyValue<System.String>("TaxNumber"); }
            set { this.SetPropertyValue<System.String>("TaxNumber", value); }
        }

        /// <summary>
        /// 是否客户
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isCustomer", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo isCustomer
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("isCustomer"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("isCustomer", value); }
        }

        /// <summary>
        /// 是否供应商
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isSupplier", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo isSupplier
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("isSupplier"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("isSupplier", value); }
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
        /// 银行账户信息表集合
        /// </summary>
        private IBusinessPartnerLines _BusinessPartnerLines;
        /// <summary>
        /// 银行账户信息表集合
        /// </summary>
        public IBusinessPartnerLines BusinessPartnerLines { get { return _BusinessPartnerLines; } }
        
        #endregion
        /// <summary>
        /// 业务伙伴构造函数
        /// </summary>
        public BusinessPartner()
        {
            
            _BusinessPartnerLines = new BusinessPartnerLines(this);            
            base.SetPropertyValue<IBusinessPartnerLines>("BusinessPartnerLines", _BusinessPartnerLines);
            
            this.ObjectType = "BusinessPartner";
        }
    }
}
