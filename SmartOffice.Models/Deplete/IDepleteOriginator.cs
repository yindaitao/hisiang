using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 消耗申请-权限用户
    /// </summary>
    public interface IDepleteOriginator : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 公司编码
        /// </summary>
        System.String  InvCompanyCode { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }
        
        /// <summary>
        /// 用户Id
        /// </summary>
        System.Int32?  UserId { get; set; }
        
        /// <summary>
        /// 使用人名称
        /// </summary>
        System.String  UserName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}