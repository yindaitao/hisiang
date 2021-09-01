using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 商机内容
    /// </summary>
    public interface ICaseContent : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 销售方案编码
        /// </summary>
        System.String  SolutionCode { get; set; }
        
        /// <summary>
        /// 父表行号
        /// </summary>
        System.Int32  ParentLineNum { get; set; }
        
        /// <summary>
        /// 事项
        /// </summary>
        System.String  Item { get; set; }
        
        /// <summary>
        /// 内容
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 是否必做
        /// </summary>
        Enumerator.emYesOrNo  IsToDo { get; set; }
        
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
        System.String  ToDoContent { get; set; }
        
        /// <summary>
        /// 附件（文件、电话录音、内容图片）
        /// </summary>
        System.String  Attachment { get; set; }
        
        /// <summary>
        /// 文件路径
        /// </summary>
        System.String  FilePath { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}