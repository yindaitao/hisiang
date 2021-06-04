using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目
    /// </summary>
    public interface IProject : IBusinessObjectBase , IMasterData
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
        /// 代码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// ref1
        /// </summary>
        System.String  ref1 { get; set; }
        
        /// <summary>
        /// ref2
        /// </summary>
        System.String  ref2 { get; set; }
        
        /// <summary>
        /// ref3
        /// </summary>
        System.String  ref3 { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}