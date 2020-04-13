using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 用户系统设置表
    /// </summary>
    public interface IUsersSystemSettings : IBusinessObjectBase , IMasterData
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
        /// 用户ID
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 状态
        /// </summary>
        Enumerator.emYesOrNo  Status { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}