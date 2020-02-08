using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 事件（跟踪、活动）
    /// </summary>
    public interface IEvent : IBusinessObjectBase , IDocument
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
        /// 事件/活动类型
        /// </summary>
        Enumerator.emEventType  EventType { get; set; }
        
        /// <summary>
        /// 发生时间
        /// </summary>
        System.DateTime?  RecordDate { get; set; }
        
        /// <summary>
        /// 记录
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 附件（文件、电话录音、内容图片）
        /// </summary>
        System.String  Attachments { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}