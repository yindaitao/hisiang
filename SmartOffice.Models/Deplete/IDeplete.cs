using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 消耗单
    /// </summary>
    public interface IDeplete : IBusinessObjectBase , IDocument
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
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据
        /// </summary>
        System.String  BaseEntry { get; set; }

        /// <summary>
        /// 基础单据描述
        /// </summary>
        System.String BaseDescription { get; set; }

        /// <summary>
        /// 单据日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        /// <summary>
        /// 用途说明
        /// </summary>
        System.String  Instructions { get; set; }
        
        /// <summary>
        /// 金额数量管理
        /// </summary>
        Enumerator.emAdvanceType  AdvanceType { get; set; }
        
        /// <summary>
        /// 指定使用范围
        /// </summary>
        Enumerator.emUsedLimit  UsedLimit { get; set; }
        
        /// <summary>
        /// 费用类型Code
        /// </summary>
        System.String  CostTypeCode { get; set; }
        
        /// <summary>
        /// 费用类型名称
        /// </summary>
        System.String  CostTypeName { get; set; }
        
        /// <summary>
        /// 费用类型类型
        /// </summary>
        System.String  CostTypeType { get; set; }
        
        /// <summary>
        /// 费用明细编码
        /// </summary>
        System.String  ReimbursementTypeCode { get; set; }
        
        /// <summary>
        /// 费用明细名称
        /// </summary>
        System.String  ReimbursementTypeName { get; set; }
        
        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 所属公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }
        
        /// <summary>
        /// 剩余金额
        /// </summary>
        System.Decimal  OpenAmount { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 剩余金额
        /// </summary>
        System.Decimal  OpenQuantity { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Quantity { get; set; }
        
        /// <summary>
        /// 支付水单
        /// </summary>
        System.String  Attachments { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 消耗申请-权限用户集合
        /// </summary>
        IDepleteOriginators DepleteOriginators { get; }
		
        #endregion
    }
}