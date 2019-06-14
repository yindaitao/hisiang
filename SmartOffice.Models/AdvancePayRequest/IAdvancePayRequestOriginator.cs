using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 预支申请-权限用户
    /// </summary>
    public interface IAdvancePayRequestOriginator : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 公司编码
        /// </summary>
        System.String  CompanyCode { get; set; }
        
        /// <summary>
        /// 公司名称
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
        /// 用户Id
        /// </summary>
        System.Int32?  UserId { get; set; }
        
        /// <summary>
        /// 使用人名称
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 指定金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 指定数量
        /// </summary>
        System.Decimal  OpenCount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}