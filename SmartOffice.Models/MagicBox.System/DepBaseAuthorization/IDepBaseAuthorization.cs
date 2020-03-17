using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 部门基础权限
    /// </summary>
    public interface IDepBaseAuthorization : IBusinessObjectBase , IMasterData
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
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  OrgCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrgName { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 部门基础权限-菜单集合
        /// </summary>
        IDepBaseAuthorizationMenus DepBaseAuthorizationMenus { get; }
		
        #endregion
    }
}