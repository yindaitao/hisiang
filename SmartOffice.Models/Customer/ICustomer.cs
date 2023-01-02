using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 客户
    /// </summary>
    public interface ICustomer : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 已使用
        /// </summary>
        Enumerator.emYesOrNo  Used { get; set; }

        /// <summary>
        /// 已成交客户
        /// </summary>
        Enumerator.emYesOrNo IsContract { get; set; }

        /// <summary>
        /// 负责人/负责团队
        /// </summary>
        System.String  OwnerId { get; set; }
        
        /// <summary>
        /// 负责人/负责团队名称
        /// </summary>
        System.String  Owner { get; set; }
        
        /// <summary>
        /// 指派时间
        /// </summary>
        System.DateTime?  AssignDate { get; set; }
        
        /// <summary>
        /// 客服/客服团队
        /// </summary>
        System.Int32?  ServiceId { get; set; }
        
        /// <summary>
        /// 客服/客服团队名称
        /// </summary>
        System.String  Service { get; set; }
        
        /// <summary>
        /// 客户编码
        /// </summary>
        System.String  CustCode { get; set; }
        
        /// <summary>
        /// 客户名称
        /// </summary>
        System.String  CustName { get; set; }
        
        /// <summary>
        /// 英文名称
        /// </summary>
        System.String  ForgenName { get; set; }
        
        /// <summary>
        /// 客户简码
        /// </summary>
        System.String  ShortName { get; set; }
        
        /// <summary>
        /// 公司名称核对
        /// </summary>
        Enumerator.emYesOrNo?  isCheckName { get; set; }
        
        /// <summary>
        /// 公司类型
        /// </summary>
        Enumerator.emCustomerType?  CustomerType { get; set; }
        
        /// <summary>
        /// 公司类型说明
        /// </summary>
        System.String  CustomerTypeRemark { get; set; }
        
        /// <summary>
        /// 母公司编码
        /// </summary>
        System.String  GroupCode { get; set; }
        
        /// <summary>
        /// 母公司名称
        /// </summary>
        System.String  GroupName { get; set; }
        
        /// <summary>
        /// 母公司所在国家编码
        /// </summary>
        System.String  GroupCountryCode { get; set; }
        
        /// <summary>
        /// 母公司所在国家名称
        /// </summary>
        System.String  GroupCountryName { get; set; }
        
        /// <summary>
        /// 是否上市
        /// </summary>
        Enumerator.emYesOrNo?  isMarket { get; set; }
        
        /// <summary>
        /// 上市地点
        /// </summary>
        System.String  MarketCity { get; set; }
        
        /// <summary>
        /// 上市板块
        /// </summary>
        System.String  MarketType { get; set; }
        
        /// <summary>
        /// 地区编码
        /// </summary>
        System.String  AreaCode { get; set; }
        
        /// <summary>
        /// 地区名称
        /// </summary>
        System.String  AreaName { get; set; }
        
        /// <summary>
        /// 国家编码
        /// </summary>
        System.String  CountryCode { get; set; }
        
        /// <summary>
        /// 国家名称
        /// </summary>
        System.String  CountryName { get; set; }
        
        /// <summary>
        /// 省编码
        /// </summary>
        System.String  ProvinceCode { get; set; }
        
        /// <summary>
        /// 省名称
        /// </summary>
        System.String  ProvinceName { get; set; }
        
        /// <summary>
        /// 市编码
        /// </summary>
        System.String  CityCode { get; set; }
        
        /// <summary>
        /// 市名称
        /// </summary>
        System.String  CityName { get; set; }
        
        /// <summary>
        /// 县编码
        /// </summary>
        System.String  CountyCode { get; set; }
        
        /// <summary>
        /// 县名称
        /// </summary>
        System.String  CountyName { get; set; }
        
        /// <summary>
        /// 所属行业
        /// </summary>
        System.String  IndustryCode { get; set; }
        
        /// <summary>
        /// 所属行业
        /// </summary>
        System.String  IndustryName { get; set; }
        
        /// <summary>
        /// 行业说明
        /// </summary>
        System.String  IndustryRemark { get; set; }
        
        /// <summary>
        /// 客户来源
        /// </summary>
        System.String  SourceCode { get; set; }
        
        /// <summary>
        /// 客户来源
        /// </summary>
        System.String  SourceName { get; set; }
        
        /// <summary>
        /// 客户等级
        /// </summary>
        System.String  Level { get; set; }

        /// <summary>
        /// 公司成立时间
        /// </summary>
        System.DateTime?  RegDate { get; set; }
        
        /// <summary>
        /// 法人
        /// </summary>
        System.String  Corporation { get; set; }
        
        /// <summary>
        /// 公司统一信用代码
        /// </summary>
        System.String  UniqueCode { get; set; }
        
        /// <summary>
        /// 注册资金
        /// </summary>
        System.Decimal?  Capital { get; set; }
        
        /// <summary>
        /// 公司经营范围
        /// </summary>
        System.String  BusinessScope { get; set; }
        
        /// <summary>
        /// 注册地址
        /// </summary>
        System.String  RegAddress { get; set; }
        
        /// <summary>
        /// 公司简介
        /// </summary>
        System.String  Introduction { get; set; }

        /// <summary>
        /// 联系人
        /// </summary>
        System.String CntPerson { get; set; }

        /// <summary>
        /// 电话
        /// </summary>
        System.String  Tel { get; set; }
        
        /// <summary>
        /// 办公地址
        /// </summary>
        System.String  OfficeAddress { get; set; }
        
        /// <summary>
        /// 电子邮件
        /// </summary>
        System.String  Email { get; set; }
        
        /// <summary>
        /// 网站
        /// </summary>
        System.String  SiteWeb { get; set; }
        
        /// <summary>
        /// 人员规模
        /// </summary>
        System.Int32?  CompanyScale { get; set; }
        
        /// <summary>
        /// 营业收入（万元）
        /// </summary>
        System.Decimal  Revenue { get; set; }
        
        /// <summary>
        /// 默认收货人
        /// </summary>
        System.String  Consignee { get; set; }

        /// <summary>
        /// ref
        /// </summary>
        System.String ref1 { get; set; }

        /// <summary>
        /// ref
        /// </summary>
        System.String ref2 { get; set; }

        /// <summary>
        /// ref
        /// </summary>
        System.String ref3 { get; set; }

        /// <summary>
        /// ref
        /// </summary>
        System.String ref4 { get; set; }

        /// <summary>
        /// ref
        /// </summary>
        System.String ref5 { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 客户开票信息表集合
        /// </summary>
        ICustomerInvoices CustomerInvoices { get; }
		
        /// <summary>
        /// 客户收货人表集合
        /// </summary>
        ICustomerConsignees CustomerConsignees { get; }
		
        /// <summary>
        /// 业务伙伴-属性集合
        /// </summary>
        ICustomerProperties CustomerProperties { get; }
		
        /// <summary>
        /// 客户附件集合
        /// </summary>
        ICustomerUploads CustomerUploads { get; }
		
        #endregion
    }
}