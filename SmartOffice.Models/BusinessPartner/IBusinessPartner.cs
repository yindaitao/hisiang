using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 业务伙伴
    /// </summary>
    public interface IBusinessPartner : IBusinessObjectBase , IDocument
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
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 简码
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  BranchName { get; set; }
        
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
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 公司开户银行明细表集合
        /// </summary>
        IBusinessPartnerLines BusinessPartnerLines { get; }
		
        #endregion
    }
}