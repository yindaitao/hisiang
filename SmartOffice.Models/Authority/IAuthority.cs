using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 数据权限
    /// </summary>
    public interface IAuthority : IBusinessObjectBase , IMasterData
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
        /// 已使用
        /// </summary>
        Enumerator.emYesOrNo  Used { get; set; }
        
        /// <summary>
        /// 父项编码
        /// </summary>
        System.String  ParentCode { get; set; }
        
        /// <summary>
        /// 父项名称
        /// </summary>
        System.String  ParentName { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  AuthCode { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  AuthName { get; set; }
        
        /// <summary>
        /// 团队负责人Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 团队负责人
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 单据类型
        /// </summary>
        System.String  DocType { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 数据权限用户集合
        /// </summary>
        IAuthorityUserLines AuthorityUserLines { get; }
		
        #endregion
    }
}