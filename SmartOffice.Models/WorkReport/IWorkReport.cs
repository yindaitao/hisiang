using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 汇报
    /// </summary>
    public interface IWorkReport : IBusinessObjectBase , IDocument, IApprove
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
        /// 审批流水号
        /// </summary>
        System.Int32?  ApproveNoteEntry { get; set; }
        
        /// <summary>
        /// 审批次数
        /// </summary>
        System.Int32?  ApprovalCount { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 完成工作
        /// </summary>
        System.String  Finished { get; set; }
        
        /// <summary>
        /// 未完成工作
        /// </summary>
        System.String  NotFinished { get; set; }
        
        /// <summary>
        /// 需要协调工作
        /// </summary>
        System.String  NeedTeamWork { get; set; }
        
        /// <summary>
        /// 工作汇报
        /// </summary>
        System.String  WorkReportText { get; set; }
        
        /// <summary>
        /// 汇报类型
        /// </summary>
        Enumerator.emReportTypes?  ReportTypes { get; set; }
        
        /// <summary>
        /// 批阅人数
        /// </summary>
        System.Int32?  PeopleReadNum { get; set; }
        
        /// <summary>
        /// 图片名称
        /// </summary>
        System.String  ImgName { get; set; }
        
        /// <summary>
        /// 图片路径
        /// </summary>
        System.String  Imgs { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 汇报接收人指定明细集合
        /// </summary>
        IWorkReportLines WorkReportLines { get; }
		
        #endregion
    }
}