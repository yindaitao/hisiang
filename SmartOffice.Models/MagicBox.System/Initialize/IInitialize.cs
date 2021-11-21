using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 初始化配置
    /// </summary>
    public interface IInitialize : IBusinessObjectBase , IMasterData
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
        /// 关键值
        /// </summary>
        System.String  InitKey { get; set; }
        
        /// <summary>
        /// 关键值
        /// </summary>
        System.String  InitValue { get; set; }
        
        /// <summary>
        /// 描述
        /// </summary>
        System.String  Content { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}