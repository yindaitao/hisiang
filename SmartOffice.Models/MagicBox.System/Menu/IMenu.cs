using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 菜单
    /// </summary>
    public interface IMenu : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 显示顺序
        /// </summary>
        System.Int32?  VisOrder { get; set; }

        /// <summary>
        /// 公司编码
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 公司名称
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 菜单编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 菜单名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 菜单图标
        /// </summary>
        System.String  Icon { get; set; }
        
        /// <summary>
        /// 上级编码
        /// </summary>
        System.String  Parent { get; set; }
        
        /// <summary>
        /// 菜单类型
        /// </summary>
        MagicBoxEnumerator.emMenuType  MenuType { get; set; }

        /// <summary>
        /// 菜单数据类型
        /// </summary>
        MagicBoxEnumerator.emMenuDataType  MenuDataType { get; set; }
        
        /// <summary>
        /// 菜单数据
        /// </summary>
        System.String  MenuDataCode { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}