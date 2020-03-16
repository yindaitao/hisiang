using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 知识库
    /// </summary>
    public interface IKnowladge : IBusinessObjectBase , IDocument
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
        /// 权限类型
        /// </summary>
        Enumerator.emAuthType  AuthType { get; set; }
        
        /// <summary>
        /// 负责人/负责团队
        /// </summary>
        System.Int32?  OwnerId { get; set; }
        
        /// <summary>
        /// 负责人/负责团队名称
        /// </summary>
        System.String  Owner { get; set; }
        
        /// <summary>
        /// 指派时间
        /// </summary>
        System.DateTime?  AssignDate { get; set; }
        
        /// <summary>
        /// 知识类型
        /// </summary>
        Enumerator.emKnowladgeType  KnowladgeType { get; set; }
        
        /// <summary>
        /// 标题
        /// </summary>
        System.String  Subject { get; set; }
        
        /// <summary>
        /// 内容
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 版本
        /// </summary>
        System.String  Ver { get; set; }
        
        /// <summary>
        /// 附件（文件、电话录音、内容图片）
        /// </summary>
        System.String  Attachments { get; set; }
        
        /// <summary>
        /// 附件路径
        /// </summary>
        System.String  FilePath { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}