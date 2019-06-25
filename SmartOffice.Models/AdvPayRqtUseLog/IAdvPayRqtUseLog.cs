using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 预支使用记录
    /// </summary>
    public interface IAdvPayRqtUseLog : IBusinessObjectBase , IDocument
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
        /// 预支明细DocEntry
        /// </summary>
        System.Int32  BaseEntry { get; set; }
        
        /// <summary>
        /// 预支明细LineNum
        /// </summary>
        System.Int32  BaseLineNum { get; set; }
        
        /// <summary>
        /// 使用人Id
        /// </summary>
        System.Int32?  UseUserId { get; set; }
        
        /// <summary>
        /// 使用人名称
        /// </summary>
        System.String  UseUserName { get; set; }
        
        /// <summary>
        /// 使用日期
        /// </summary>
        System.DateTime?  DocDate { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 图片名称
        /// </summary>
        System.String  ImgName { get; set; }
        
        /// <summary>
        /// 图片路径
        /// </summary>
        System.String  Imgs { get; set; }
        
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
        /// 收款公司Id
        /// </summary>
        System.String  PayToCompanyId { get; set; }
        
        /// <summary>
        /// 收款公司
        /// </summary>
        System.String  PayToCompanyName { get; set; }
        
        /// <summary>
        /// 使用金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 使用数量
        /// </summary>
        System.Decimal  Count { get; set; }
        
        /// <summary>
        /// 用途说明
        /// </summary>
        System.String  Instructions { get; set; }
        
        /// <summary>
        /// 发票类型
        /// </summary>
        System.String  VatCode { get; set; }
        
        /// <summary>
        /// 发票类型名称
        /// </summary>
        System.String  VatName { get; set; }
        
        /// <summary>
        /// 税率
        /// </summary>
        System.Decimal  VatRate { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 费用车辆Code
        /// </summary>
        System.String  VehicleManagementCode { get; set; }
        
        /// <summary>
        /// 费用车辆名称
        /// </summary>
        System.String  VehicleManagementName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}