using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 公告/通知
    /// </summary>
    public interface INotice : IBusinessObjectBase , IDocument, IApprove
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
        /// 主题
        /// </summary>
        System.String  Subject { get; set; }
        
        /// <summary>
        /// 内容
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 范围
        /// </summary>
        Enumerator.emLimit  Limit { get; set; }
        
        /// <summary>
        /// 全部人员是否需要回复
        /// </summary>
        Enumerator.emYesOrNo  AllisFeedback { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String  Attachment { get; set; }
        
        /// <summary>
        /// 发送时间
        /// </summary>
        System.DateTime?  SendDate { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 参会人员集合
        /// </summary>
        INoticeLines NoticeLines { get; }
		
        #endregion
    }
}