using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目事件
    /// </summary>
    public interface IProjectEvent : IBusinessObjectBase , IDocument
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
        /// 项目编码
        /// </summary>
        System.String  PrjCode { get; set; }
        
        /// <summary>
        /// 项目名称
        /// </summary>
        System.String  PrjName { get; set; }
        
        /// <summary>
        /// 事件类型
        /// </summary>
        Enumerator.emProjectEventType  ProjectEventType { get; set; }
        
        /// <summary>
        /// 原责任人Id
        /// </summary>
        System.Int32?  OldOwnerId { get; set; }
        
        /// <summary>
        /// 原责任人姓名
        /// </summary>
        System.String  OldOwnerName { get; set; }
        
        /// <summary>
        /// 原责任人Id
        /// </summary>
        System.Int32?  NewOwnerId { get; set; }
        
        /// <summary>
        /// 原责任人姓名
        /// </summary>
        System.String  NewOwnerName { get; set; }
        
        /// <summary>
        /// 成员Id
        /// </summary>
        System.Int32?  MemberId { get; set; }
        
        /// <summary>
        /// 成员姓名
        /// </summary>
        System.String  MemberName { get; set; }
        
        /// <summary>
        /// 计划人天
        /// </summary>
        System.Int32?  Duration { get; set; }
        
        /// <summary>
        /// 开始时间
        /// </summary>
        System.DateTime?  StartDate { get; set; }
        
        /// <summary>
        /// 结束时间
        /// </summary>
        System.DateTime?  EndDate { get; set; }
        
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