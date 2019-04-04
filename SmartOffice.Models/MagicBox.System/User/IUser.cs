using System;
using MagicBox;
using MagicBox.Core;
using static MagicBox.MagicBoxEnumerator;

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
        /// 部门编码
        /// </summary>
        System.String OrganizationCode { get; set; }

        /// <summary>
        /// 部门名称
        /// </summary>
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
        /// 角色
        /// </summary>
        RoleType RoleType { get; set; }

        /// <summary>
        /// 电话
        /// </summary>
        System.String Tel1 { get; set; }

        /// <summary>
        /// 电话
        /// </summary>
        System.String Tel2 { get; set; }

        /// <summary>
        /// 地区选择索引
        /// </summary>
        System.String AreaIndex { get; set; }

        /// <summary>
        /// 省代码
        /// </summary>
        System.String ProvinceCode { get; set; }

        /// <summary>
        /// 省名称
        /// </summary>
        System.String Province { get; set; }

        /// <summary>
        /// 地市代码
        /// </summary>
        System.String CityCode { get; set; }

        /// <summary>
        /// 地市名称
        /// </summary>
        System.String City { get; set; }

        /// <summary>
        /// 区县代码
        /// </summary>
        System.String DistrictCode { get; set; }

        /// <summary>
        /// 区县名称
        /// </summary>
        System.String District { get; set; }

        /// <summary>
        /// 地址
        /// </summary>
        System.String Address { get; set; }



        /// <summary>
        /// 生日
        /// </summary>
        System.DateTime? Birthday { get; set; }


        /// <summary>
        /// 邮箱
        /// </summary>
        System.String eMail { get; set; }

        /// <summary>
        /// 头像
        /// </summary>
        System.String ProfilePhoto { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}