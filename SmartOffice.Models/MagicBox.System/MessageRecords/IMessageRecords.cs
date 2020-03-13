using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 警报消息
    /// </summary>
    public interface IMessageRecords : IBusinessObjectBase , IDocument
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
        /// 可用
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  Activated { get; set; }
        
        /// <summary>
        /// 消息主题
        /// </summary>
        System.String  Subject { get; set; }
        
        /// <summary>
        /// 消息日期
        /// </summary>
        System.DateTime  MessageDate { get; set; }
        
        /// <summary>
        /// 消息内容
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 消息内容(显示内容)
        /// </summary>
        System.String  ShowContent { get; set; }
        
        /// <summary>
        /// 消息类型
        /// </summary>
        MagicBoxEnumerator.emMessageType  MessageType { get; set; }
        
        /// <summary>
        /// 目标单据号
        /// </summary>
        System.Int32?  TargetEntry { get; set; }
        
        /// <summary>
        /// 发件人
        /// </summary>
        System.Int32?  From { get; set; }
        
        /// <summary>
        /// 发件人名称
        /// </summary>
        System.String  FromName { get; set; }
        
        /// <summary>
        /// 收件人
        /// </summary>
        System.Int32  To { get; set; }
        
        /// <summary>
        /// 发件人名称
        /// </summary>
        System.String  ToName { get; set; }
        
        /// <summary>
        /// 已读/已推送
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isRead { get; set; }
        
        /// <summary>
        /// 是否操作
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  IsAction { get; set; }
        
        /// <summary>
        /// 操作对象模块
        /// </summary>
        System.String  ActionModel { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}