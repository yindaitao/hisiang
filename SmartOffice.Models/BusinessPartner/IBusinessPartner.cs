using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 业务伙伴
    /// </summary>
    public interface IBusinessPartner : IBusinessObjectBase , IMasterData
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
        /// 记账公司Id
        /// </summary>
        System.String InvCompanyId { get; set; }

        /// <summary>
        /// 记账公司
        /// </summary>
        System.String InvCompanyName { get; set; }

        /// <summary>
        /// 已使用
        /// </summary>
        Enumerator.emYesOrNo  Used { get; set; }

        /// <summary>
        /// 业务伙伴类型
        /// </summary>
        Enumerator.emBPType BPType { get; set; }

        /// <summary>
        /// 编码
        /// </summary>
        System.String  BPCode { get; set; }
        
        /// <summary>
        /// 简码
        /// </summary>
        System.String  ShortName { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  BPName { get; set; }
        
        /// <summary>
        /// 注册地址
        /// </summary>
        System.String  RegisterAddress { get; set; }
        
        /// <summary>
        /// 办公地址
        /// </summary>
        System.String  OfficeAddress { get; set; }
        
        /// <summary>
        /// 公司电话
        /// </summary>
        System.String  Phone { get; set; }
        
        /// <summary>
        /// 公司税号
        /// </summary>
        System.String  TaxNumber { get; set; }

        /// <summary>
        /// 是否客户
        /// </summary>
        Enumerator.emYesOrNo isCustomer { get; set; }

        /// <summary>
        /// 是否供应商
        /// </summary>
        Enumerator.emYesOrNo isSupplier { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 银行账户信息表集合
        /// </summary>
        IBusinessPartnerLines BusinessPartnerLines { get; }
		
        #endregion
    }
}