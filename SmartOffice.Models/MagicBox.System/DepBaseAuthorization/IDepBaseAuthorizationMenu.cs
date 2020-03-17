using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 部门基础权限-菜单
    /// </summary>
    public interface IDepBaseAuthorizationMenu : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 菜单代码
        /// </summary>
        System.String  MenuCode { get; set; }
        
        /// <summary>
        /// 菜单名称
        /// </summary>
        System.String  MenuName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}