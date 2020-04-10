using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 数据权限
    /// </summary>
    public interface IDataAuthorization : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.Int32  UniqueId { get; set; }
        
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
        /// 用户ID
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 数据权限范围
        /// </summary>
        MagicBoxEnumerator.emDataPermissionRange  DataPermissionRange { get; set; }
        
        /// <summary>
        /// 模块编码
        /// </summary>
        System.String  ModulCode { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 数据按钮权限集合
        /// </summary>
        IDataButtonAuthorizations DataButtonAuthorizations { get; }
		
        #endregion
    }
}