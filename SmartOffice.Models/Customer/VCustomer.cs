using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 客户
    /// </summary>
    public class VCustomer : BusinessObjectBase, ISimple
    {
        /// <summary>
        /// 客户
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "V_Customer")]
        public override string TableName
        {
            get { return "V_Customer"; }
        }
        #region properties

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
        [PropertyMapping(FieldName = "Creator", DbType = typeof(String))]
        public System.String Creator
        {
            get { return this.GetPropertyValue<System.String>("Creator"); }
            set { this.SetPropertyValue<System.String>("Creator", value); }
        }

        /// <summary>
        /// 创建时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "UpdateDate", DbType = typeof(DateTime))]
        public System.DateTime UpdateDate
        {
            get { return this.GetPropertyValue<System.DateTime>("UpdateDate"); }
            set { this.SetPropertyValue<System.DateTime>("UpdateDate", value); }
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
        /// 负责人/负责团队
        /// </summary>
        [PropertyMapping(FieldName = "OwnerId", DbType = typeof(String))]
        public System.String OwnerId
        {
            get { return this.GetPropertyValue<System.String>("OwnerId"); }
            set { this.SetPropertyValue<System.String>("OwnerId", value); }
        }

        /// <summary>
        /// 负责人/负责团队名称
        /// </summary>
        [PropertyMapping(FieldName = "Owner", DbType = typeof(String))]
        public System.String Owner
        {
            get { return this.GetPropertyValue<System.String>("Owner"); }
            set { this.SetPropertyValue<System.String>("Owner", value); }
        }

        /// <summary>
        /// 客户编码
        /// </summary>
        [PropertyMapping(FieldName = "CustCode", DbType = typeof(String), IsUnionKey = true, IsAutoCode = true)]
        public System.String CustCode
        {
            get { return this.GetPropertyValue<System.String>("CustCode"); }
            set { this.SetPropertyValue<System.String>("CustCode", value); }
        }

        /// <summary>
        /// 客户名称
        /// </summary>
        [PropertyMapping(FieldName = "CustName", DbType = typeof(String))]
        public System.String CustName
        {
            get { return this.GetPropertyValue<System.String>("CustName"); }
            set { this.SetPropertyValue<System.String>("CustName", value); }
        }

        /// <summary>
        /// 地区名称
        /// </summary>
        [PropertyMapping(FieldName = "AreaName", DbType = typeof(String))]
        public System.String AreaName
        {
            get { return this.GetPropertyValue<System.String>("AreaName"); }
            set { this.SetPropertyValue<System.String>("AreaName", value); }
        }

        /// <summary>
        /// 国家名称
        /// </summary>
        [PropertyMapping(FieldName = "CountryName", DbType = typeof(String))]
        public System.String CountryName
        {
            get { return this.GetPropertyValue<System.String>("CountryName"); }
            set { this.SetPropertyValue<System.String>("CountryName", value); }
        }

        /// <summary>
        /// 省名称
        /// </summary>
        [PropertyMapping(FieldName = "ProvinceName", DbType = typeof(String))]
        public System.String ProvinceName
        {
            get { return this.GetPropertyValue<System.String>("ProvinceName"); }
            set { this.SetPropertyValue<System.String>("ProvinceName", value); }
        }

        /// <summary>
        /// 市名称
        /// </summary>
        [PropertyMapping(FieldName = "CityName", DbType = typeof(String))]
        public System.String CityName
        {
            get { return this.GetPropertyValue<System.String>("CityName"); }
            set { this.SetPropertyValue<System.String>("CityName", value); }
        }

        /// <summary>
        /// 县名称
        /// </summary>
        [PropertyMapping(FieldName = "CountyName", DbType = typeof(String))]
        public System.String CountyName
        {
            get { return this.GetPropertyValue<System.String>("CountyName"); }
            set { this.SetPropertyValue<System.String>("CountyName", value); }
        }

        /// <summary>
        /// 公司简介
        /// </summary>
        [PropertyMapping(FieldName = "Introduction", DbType = typeof(String))]
        public System.String Introduction
        {
            get { return this.GetPropertyValue<System.String>("Introduction"); }
            set { this.SetPropertyValue<System.String>("Introduction", value); }
        }

        /// <summary>
        /// 联系人
        /// </summary>
        [PropertyMapping(FieldName = "CntPerson", DbType = typeof(String))]
        public System.String CntPerson
        {
            get { return this.GetPropertyValue<System.String>("CntPerson"); }
            set { this.SetPropertyValue<System.String>("CntPerson", value); }
        }

        /// <summary>
        /// 电话
        /// </summary>
        [PropertyMapping(FieldName = "Tel", DbType = typeof(String))]
        public System.String Tel
        {
            get { return this.GetPropertyValue<System.String>("Tel"); }
            set { this.SetPropertyValue<System.String>("Tel", value); }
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
        /// 已成交客户
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsContract", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsContract
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsContract"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsContract", value); }
        }

        /// <summary>
        /// 公司类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "CustomerType", DbType = typeof(String))]
        public Enumerator.emCustomerType? CustomerType
        {
            get { return this.GetPropertyValue<Enumerator.emCustomerType?>("CustomerType"); }
            set { this.SetPropertyValue<Enumerator.emCustomerType?>("CustomerType", value); }
        }

        /// <summary>
        /// 所属行业
        /// </summary>
        [PropertyMapping(FieldName = "IndustryName", DbType = typeof(String))]
        public System.String IndustryName
        {
            get { return this.GetPropertyValue<System.String>("IndustryName"); }
            set { this.SetPropertyValue<System.String>("IndustryName", value); }
        }

        /// <summary>
        /// 客户来源
        /// </summary>
        [PropertyMapping(FieldName = "SourceName", DbType = typeof(String))]
        public System.String SourceName
        {
            get { return this.GetPropertyValue<System.String>("SourceName"); }
            set { this.SetPropertyValue<System.String>("SourceName", value); }
        }

        #endregion
        #region Collection

        #endregion
        /// <summary>
        /// 客户构造函数
        /// </summary>
        public VCustomer()
        {

        }
    }
}
