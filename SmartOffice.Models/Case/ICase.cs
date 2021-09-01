using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 商机
    /// </summary>
    public interface ICase : IBusinessObjectBase , IDocument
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
        /// 基础对象(客户/联系人)
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础对象编码
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 主题
        /// </summary>
        System.String  Subject { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 销售步骤集合
        /// </summary>
        ICaseStages CaseStages { get; }
		
        #endregion
    }
}