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
        System.String  WechatOpenID_MP { get; set; }
        
        /// <summary>
        /// 组织机构
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 组织机构名称
        /// </summary>
        System.String  OrganizationName { get; set; }

        /// <summary>
        /// 用户类型
        /// </summary>
        MagicBoxEnumerator.emUserType  UserType { get; set; }

        /// <summary>
        /// 是否首席财务官/总监
        /// </summary>
        MagicBoxEnumerator.emYesOrNo IsCFO { get; set; }

        /// <summary>
        /// 是否财务经理/主管
        /// </summary>
        MagicBoxEnumerator.emYesOrNo IsFinanceManager { get; set; }

        /// <summary>
        /// 是否财务人员
        /// </summary>
        MagicBoxEnumerator.emYesOrNo IsFinance { get; set; }

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 头像
        /// </summary>
        System.String  Avatar { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}