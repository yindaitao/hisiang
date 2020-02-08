using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 数据权限用户
    /// </summary>
    public interface IAuthorityUserLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  AuthCode { get; set; }
        
        /// <summary>
        /// 用户Id
        /// </summary>
        System.String  UserId { get; set; }
        
        /// <summary>
        /// 用户名
        /// </summary>
        System.String  UserName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}