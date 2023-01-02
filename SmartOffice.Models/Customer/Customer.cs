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
    public class Customer : BusinessObjectBase, ICustomer
    {
        /// <summary>
        /// 客户
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Customer")]
        public override string TableName
        {
            get { return "Customer"; }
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
        [PropertyMapping(FieldName = "Owner", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "OwnerId", RightField = "UserId")]
        public System.String Owner
        {
            get { return this.GetPropertyValue<System.String>("Owner"); }
            set { this.SetPropertyValue<System.String>("Owner", value); }
        }
        
        /// <summary>
        /// 指派时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "AssignDate", DbType = typeof(DateTime))]
        public System.DateTime? AssignDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("AssignDate"); }
            set { this.SetPropertyValue<System.DateTime?>("AssignDate", value); }
        }
        
        /// <summary>
        /// 客服/客服团队
        /// </summary>
        [PropertyMapping(FieldName = "ServiceId", DbType = typeof(Int32))]
        public System.Int32? ServiceId
        {
            get { return this.GetPropertyValue<System.Int32?>("ServiceId"); }
            set { this.SetPropertyValue<System.Int32?>("ServiceId", value); }
        }
        
        /// <summary>
        /// 客服/客服团队名称
        /// </summary>
        [PropertyMapping(FieldName = "Service", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "ServiceId", RightField = "UserId")]
        public System.String Service
        {
            get { return this.GetPropertyValue<System.String>("Service"); }
            set { this.SetPropertyValue<System.String>("Service", value); }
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
        /// 英文名称
        /// </summary>
        [PropertyMapping(FieldName = "ForgenName", DbType = typeof(String))]
        public System.String ForgenName
        {
            get { return this.GetPropertyValue<System.String>("ForgenName"); }
            set { this.SetPropertyValue<System.String>("ForgenName", value); }
        }
        
        /// <summary>
        /// 客户简码
        /// </summary>
        [PropertyMapping(FieldName = "ShortName", DbType = typeof(String))]
        public System.String ShortName
        {
            get { return this.GetPropertyValue<System.String>("ShortName"); }
            set { this.SetPropertyValue<System.String>("ShortName", value); }
        }
        
        /// <summary>
        /// 公司名称核对
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isCheckName", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isCheckName
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isCheckName"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isCheckName", value); }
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
        /// 公司类型说明
        /// </summary>
        [PropertyMapping(FieldName = "CustomerTypeRemark", DbType = typeof(String))]
        public System.String CustomerTypeRemark
        {
            get { return this.GetPropertyValue<System.String>("CustomerTypeRemark"); }
            set { this.SetPropertyValue<System.String>("CustomerTypeRemark", value); }
        }
        
        /// <summary>
        /// 母公司编码
        /// </summary>
        [PropertyMapping(FieldName = "GroupCode", DbType = typeof(String))]
        public System.String GroupCode
        {
            get { return this.GetPropertyValue<System.String>("GroupCode"); }
            set { this.SetPropertyValue<System.String>("GroupCode", value); }
        }
        
        /// <summary>
        /// 母公司名称
        /// </summary>
        [PropertyMapping(FieldName = "GroupName", DbType = typeof(String))]
        public System.String GroupName
        {
            get { return this.GetPropertyValue<System.String>("GroupName"); }
            set { this.SetPropertyValue<System.String>("GroupName", value); }
        }
        
        /// <summary>
        /// 母公司所在国家编码
        /// </summary>
        [PropertyMapping(FieldName = "GroupCountryCode", DbType = typeof(String))]
        public System.String GroupCountryCode
        {
            get { return this.GetPropertyValue<System.String>("GroupCountryCode"); }
            set { this.SetPropertyValue<System.String>("GroupCountryCode", value); }
        }
        
        /// <summary>
        /// 母公司所在国家名称
        /// </summary>
        [PropertyMapping(FieldName = "GroupCountryName", DbType = typeof(String), IsLink = true, LinkTable = "Country", ShowField = "Name", LeftField = "GroupCountryName", RightField = "Code")]
        public System.String GroupCountryName
        {
            get { return this.GetPropertyValue<System.String>("GroupCountryName"); }
            set { this.SetPropertyValue<System.String>("GroupCountryName", value); }
        }
        
        /// <summary>
        /// 是否上市
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isMarket", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isMarket
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isMarket"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isMarket", value); }
        }
        
        /// <summary>
        /// 上市地点
        /// </summary>
        [PropertyMapping(FieldName = "MarketCity", DbType = typeof(String))]
        public System.String MarketCity
        {
            get { return this.GetPropertyValue<System.String>("MarketCity"); }
            set { this.SetPropertyValue<System.String>("MarketCity", value); }
        }
        
        /// <summary>
        /// 上市板块
        /// </summary>
        [PropertyMapping(FieldName = "MarketType", DbType = typeof(String))]
        public System.String MarketType
        {
            get { return this.GetPropertyValue<System.String>("MarketType"); }
            set { this.SetPropertyValue<System.String>("MarketType", value); }
        }
        
        /// <summary>
        /// 地区编码
        /// </summary>
        [PropertyMapping(FieldName = "AreaCode", DbType = typeof(String))]
        public System.String AreaCode
        {
            get { return this.GetPropertyValue<System.String>("AreaCode"); }
            set { this.SetPropertyValue<System.String>("AreaCode", value); }
        }
        
        /// <summary>
        /// 地区名称
        /// </summary>
        [PropertyMapping(FieldName = "AreaName", DbType = typeof(String), IsLink = true, LinkTable = "Area", ShowField = "Name", LeftField = "AreaCode", RightField = "Code")]
        public System.String AreaName
        {
            get { return this.GetPropertyValue<System.String>("AreaName"); }
            set { this.SetPropertyValue<System.String>("AreaName", value); }
        }
        
        /// <summary>
        /// 国家编码
        /// </summary>
        [PropertyMapping(FieldName = "CountryCode", DbType = typeof(String))]
        public System.String CountryCode
        {
            get { return this.GetPropertyValue<System.String>("CountryCode"); }
            set { this.SetPropertyValue<System.String>("CountryCode", value); }
        }
        
        /// <summary>
        /// 国家名称
        /// </summary>
        [PropertyMapping(FieldName = "CountryName", DbType = typeof(String), IsLink = true, LinkTable = "Country", ShowField = "Name", LeftField = "CountryCode", RightField = "Code")]
        public System.String CountryName
        {
            get { return this.GetPropertyValue<System.String>("CountryName"); }
            set { this.SetPropertyValue<System.String>("CountryName", value); }
        }
        
        /// <summary>
        /// 省编码
        /// </summary>
        [PropertyMapping(FieldName = "ProvinceCode", DbType = typeof(String))]
        public System.String ProvinceCode
        {
            get { return this.GetPropertyValue<System.String>("ProvinceCode"); }
            set { this.SetPropertyValue<System.String>("ProvinceCode", value); }
        }
        
        /// <summary>
        /// 省名称
        /// </summary>
        [PropertyMapping(FieldName = "ProvinceName", DbType = typeof(String), IsLink = true, LinkTable = "Province", ShowField = "Name", LeftField = "ProvinceCode", RightField = "Code")]
        public System.String ProvinceName
        {
            get { return this.GetPropertyValue<System.String>("ProvinceName"); }
            set { this.SetPropertyValue<System.String>("ProvinceName", value); }
        }
        
        /// <summary>
        /// 市编码
        /// </summary>
        [PropertyMapping(FieldName = "CityCode", DbType = typeof(String))]
        public System.String CityCode
        {
            get { return this.GetPropertyValue<System.String>("CityCode"); }
            set { this.SetPropertyValue<System.String>("CityCode", value); }
        }
        
        /// <summary>
        /// 市名称
        /// </summary>
        [PropertyMapping(FieldName = "CityName", DbType = typeof(String), IsLink = true, LinkTable = "City", ShowField = "Name", LeftField = "CityCode", RightField = "Code")]
        public System.String CityName
        {
            get { return this.GetPropertyValue<System.String>("CityName"); }
            set { this.SetPropertyValue<System.String>("CityName", value); }
        }
        
        /// <summary>
        /// 县编码
        /// </summary>
        [PropertyMapping(FieldName = "CountyCode", DbType = typeof(String))]
        public System.String CountyCode
        {
            get { return this.GetPropertyValue<System.String>("CountyCode"); }
            set { this.SetPropertyValue<System.String>("CountyCode", value); }
        }
        
        /// <summary>
        /// 县名称
        /// </summary>
        [PropertyMapping(FieldName = "CountyName", DbType = typeof(String), IsLink = true, LinkTable = "County", ShowField = "Name", LeftField = "CountyCode", RightField = "Code")]
        public System.String CountyName
        {
            get { return this.GetPropertyValue<System.String>("CountyName"); }
            set { this.SetPropertyValue<System.String>("CountyName", value); }
        }
        
        /// <summary>
        /// 所属行业
        /// </summary>
        [PropertyMapping(FieldName = "IndustryCode", DbType = typeof(String))]
        public System.String IndustryCode
        {
            get { return this.GetPropertyValue<System.String>("IndustryCode"); }
            set { this.SetPropertyValue<System.String>("IndustryCode", value); }
        }
        
        /// <summary>
        /// 所属行业
        /// </summary>
        [PropertyMapping(FieldName = "IndustryName", DbType = typeof(String), IsLink = true, LinkTable = "Industry", ShowField = "Name", LeftField = "IndustryCode", RightField = "Code")]
        public System.String IndustryName
        {
            get { return this.GetPropertyValue<System.String>("IndustryName"); }
            set { this.SetPropertyValue<System.String>("IndustryName", value); }
        }
        
        /// <summary>
        /// 行业说明
        /// </summary>
        [PropertyMapping(FieldName = "IndustryRemark", DbType = typeof(String))]
        public System.String IndustryRemark
        {
            get { return this.GetPropertyValue<System.String>("IndustryRemark"); }
            set { this.SetPropertyValue<System.String>("IndustryRemark", value); }
        }
        
        /// <summary>
        /// 客户来源
        /// </summary>
        [PropertyMapping(FieldName = "SourceCode", DbType = typeof(String))]
        public System.String SourceCode
        {
            get { return this.GetPropertyValue<System.String>("SourceCode"); }
            set { this.SetPropertyValue<System.String>("SourceCode", value); }
        }
        
        /// <summary>
        /// 客户来源
        /// </summary>
        [PropertyMapping(FieldName = "SourceName", DbType = typeof(String), IsLink = true, LinkTable = "Source", ShowField = "Name", LeftField = "SourceCode", RightField = "Code")]
        public System.String SourceName
        {
            get { return this.GetPropertyValue<System.String>("SourceName"); }
            set { this.SetPropertyValue<System.String>("SourceName", value); }
        }
        
        /// <summary>
        /// 客户等级
        /// </summary>
        [PropertyMapping(FieldName = "Level", DbType = typeof(String))]
        public System.String Level
        {
            get { return this.GetPropertyValue<System.String>("Level"); }
            set { this.SetPropertyValue<System.String>("Level", value); }
        }

        /// <summary>
        /// 公司成立时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "RegDate", DbType = typeof(DateTime))]
        public System.DateTime? RegDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("RegDate"); }
            set { this.SetPropertyValue<System.DateTime?>("RegDate", value); }
        }
        
        /// <summary>
        /// 法人
        /// </summary>
        [PropertyMapping(FieldName = "Corporation", DbType = typeof(String))]
        public System.String Corporation
        {
            get { return this.GetPropertyValue<System.String>("Corporation"); }
            set { this.SetPropertyValue<System.String>("Corporation", value); }
        }
        
        /// <summary>
        /// 公司统一信用代码
        /// </summary>
        [PropertyMapping(FieldName = "UniqueCode", DbType = typeof(String))]
        public System.String UniqueCode
        {
            get { return this.GetPropertyValue<System.String>("UniqueCode"); }
            set { this.SetPropertyValue<System.String>("UniqueCode", value); }
        }
        
        /// <summary>
        /// 注册资金
        /// </summary>
        [PropertyMapping(FieldName = "Capital", DbType = typeof(Decimal))]
        public System.Decimal? Capital
        {
            get { return this.GetPropertyValue<System.Decimal?>("Capital"); }
            set { this.SetPropertyValue<System.Decimal?>("Capital", value); }
        }
        
        /// <summary>
        /// 公司经营范围
        /// </summary>
        [PropertyMapping(FieldName = "BusinessScope", DbType = typeof(String))]
        public System.String BusinessScope
        {
            get { return this.GetPropertyValue<System.String>("BusinessScope"); }
            set { this.SetPropertyValue<System.String>("BusinessScope", value); }
        }
        
        /// <summary>
        /// 注册地址
        /// </summary>
        [PropertyMapping(FieldName = "RegAddress", DbType = typeof(String))]
        public System.String RegAddress
        {
            get { return this.GetPropertyValue<System.String>("RegAddress"); }
            set { this.SetPropertyValue<System.String>("RegAddress", value); }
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
        /// 办公地址
        /// </summary>
        [PropertyMapping(FieldName = "OfficeAddress", DbType = typeof(String))]
        public System.String OfficeAddress
        {
            get { return this.GetPropertyValue<System.String>("OfficeAddress"); }
            set { this.SetPropertyValue<System.String>("OfficeAddress", value); }
        }
        
        /// <summary>
        /// 电子邮件
        /// </summary>
        [PropertyMapping(FieldName = "Email", DbType = typeof(String))]
        public System.String Email
        {
            get { return this.GetPropertyValue<System.String>("Email"); }
            set { this.SetPropertyValue<System.String>("Email", value); }
        }
        
        /// <summary>
        /// 网站
        /// </summary>
        [PropertyMapping(FieldName = "SiteWeb", DbType = typeof(String))]
        public System.String SiteWeb
        {
            get { return this.GetPropertyValue<System.String>("SiteWeb"); }
            set { this.SetPropertyValue<System.String>("SiteWeb", value); }
        }
        
        /// <summary>
        /// 人员规模
        /// </summary>
        [PropertyMapping(FieldName = "CompanyScale", DbType = typeof(Int32))]
        public System.Int32? CompanyScale
        {
            get { return this.GetPropertyValue<System.Int32?>("CompanyScale"); }
            set { this.SetPropertyValue<System.Int32?>("CompanyScale", value); }
        }
        
        /// <summary>
        /// 营业收入（万元）
        /// </summary>
        [PropertyMapping(FieldName = "Revenue", DbType = typeof(Decimal))]
        public System.Decimal Revenue
        {
            get { return this.GetPropertyValue<System.Decimal>("Revenue"); }
            set { this.SetPropertyValue<System.Decimal>("Revenue", value); }
        }
        
        /// <summary>
        /// 默认收货人
        /// </summary>
        [PropertyMapping(FieldName = "Consignee", DbType = typeof(String))]
        public System.String Consignee
        {
            get { return this.GetPropertyValue<System.String>("Consignee"); }
            set { this.SetPropertyValue<System.String>("Consignee", value); }
        }

        /// <summary>
        /// ref
        /// </summary>
        [PropertyMapping(FieldName = "ref1", DbType = typeof(String))]
        public System.String ref1
        {
            get { return this.GetPropertyValue<System.String>("ref1"); }
            set { this.SetPropertyValue<System.String>("ref1", value); }
        }

        /// <summary>
        /// ref
        /// </summary>
        [PropertyMapping(FieldName = "ref2", DbType = typeof(String))]
        public System.String ref2
        {
            get { return this.GetPropertyValue<System.String>("ref2"); }
            set { this.SetPropertyValue<System.String>("ref2", value); }
        }

        /// <summary>
        /// ref
        /// </summary>
        [PropertyMapping(FieldName = "ref3", DbType = typeof(String))]
        public System.String ref3
        {
            get { return this.GetPropertyValue<System.String>("ref3"); }
            set { this.SetPropertyValue<System.String>("ref3", value); }
        }

        /// <summary>
        /// ref
        /// </summary>
        [PropertyMapping(FieldName = "ref4", DbType = typeof(String))]
        public System.String ref4
        {
            get { return this.GetPropertyValue<System.String>("ref4"); }
            set { this.SetPropertyValue<System.String>("ref4", value); }
        }

        /// <summary>
        /// ref
        /// </summary>
        [PropertyMapping(FieldName = "ref5", DbType = typeof(String))]
        public System.String ref5
        {
            get { return this.GetPropertyValue<System.String>("ref5"); }
            set { this.SetPropertyValue<System.String>("ref5", value); }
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
        /// 客户开票信息表集合
        /// </summary>
        private ICustomerInvoices _CustomerInvoices;
        /// <summary>
        /// 客户开票信息表集合
        /// </summary>
        public ICustomerInvoices CustomerInvoices { get { return _CustomerInvoices; } }
        
        /// <summary>
        /// 客户收货人表集合
        /// </summary>
        private ICustomerConsignees _CustomerConsignees;
        /// <summary>
        /// 客户收货人表集合
        /// </summary>
        public ICustomerConsignees CustomerConsignees { get { return _CustomerConsignees; } }
        
        /// <summary>
        /// 业务伙伴-属性集合
        /// </summary>
        private ICustomerProperties _CustomerProperties;
        /// <summary>
        /// 业务伙伴-属性集合
        /// </summary>
        public ICustomerProperties CustomerProperties { get { return _CustomerProperties; } }
        
        /// <summary>
        /// 客户附件集合
        /// </summary>
        private ICustomerUploads _CustomerUploads;
        /// <summary>
        /// 客户附件集合
        /// </summary>
        public ICustomerUploads CustomerUploads { get { return _CustomerUploads; } }
        
        #endregion
        /// <summary>
        /// 客户构造函数
        /// </summary>
        public Customer()
        {
            
            _CustomerInvoices = new CustomerInvoices(this);            
            base.SetPropertyValue<ICustomerInvoices>("CustomerInvoices", _CustomerInvoices);
            
            _CustomerConsignees = new CustomerConsignees(this);            
            base.SetPropertyValue<ICustomerConsignees>("CustomerConsignees", _CustomerConsignees);
            
            _CustomerProperties = new CustomerProperties(this);            
            base.SetPropertyValue<ICustomerProperties>("CustomerProperties", _CustomerProperties);
            
            _CustomerUploads = new CustomerUploads(this);            
            base.SetPropertyValue<ICustomerUploads>("CustomerUploads", _CustomerUploads);
            
            this.ObjectType = "Customer";
        }
    }
}
