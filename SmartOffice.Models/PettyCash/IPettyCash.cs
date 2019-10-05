using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 备用金
    /// </summary>
    public interface IPettyCash : IBusinessObjectBase , IMasterData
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
        /// 编码
        /// </summary>
        System.String  PettyCashCode { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  PettyCashName { get; set; }
        
        /// <summary>
        /// 余额
        /// </summary>
        System.String  Balance { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}