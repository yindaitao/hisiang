using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 用户
    /// </summary>
    public interface IUser : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 用户ID
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 用户编码
        /// </summary>
        System.String  UserCode { get; set; }
        
        /// <summary>
        /// 用户名
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 密码
        /// </summary>
        System.String  Password { get; set; }
        
        /// <summary>
        /// 微信ID
        /// </summary>
        System.String  WechatOpenID { get; set; }

        /// <summary>
        /// 微信小程序ID
        /// </summary>
        System.String WechatOpenID_MP { get; set; }

        /// <summary>
        /// 组织机构
        /// </summary>
        System.String OrganizationCode { get; set; }
        System.String OrganizationName { get; set; }

        /// <summary>
        /// 超级用户
        /// </summary>
        MagicBoxEnumerator.emYesOrNo SuperUser { get; set; }

        /// <summary>
        /// 公司编码
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 公司名称
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 性别
        /// </summary>
        MagicBoxEnumerator.emManOrWoman Sex { get; set; }

        /// <summary>
        /// 电话
        /// </summary>
        System.Int32? Tel1 { get; set; }

        /// <summary>
        /// 电话
        /// </summary>
        System.Int32? Tel2 { get; set; }

        /// <summary>
        /// 地址
        /// </summary>
        System.String Address { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}