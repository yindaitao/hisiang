using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 微信模板消息
    /// </summary>
    public interface IWMTemplate : IBusinessObjectBase , IMasterData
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
        /// 模板简码
        /// </summary>
        System.String  template_id_short { get; set; }
        
        /// <summary>
        /// 模板Id
        /// </summary>
        System.String  template_id { get; set; }
        
        /// <summary>
        /// 标题
        /// </summary>
        System.String  title { get; set; }
        
        /// <summary>
        /// 内容
        /// </summary>
        System.String  content { get; set; }
        
        /// <summary>
        /// 示例
        /// </summary>
        System.String  example { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}