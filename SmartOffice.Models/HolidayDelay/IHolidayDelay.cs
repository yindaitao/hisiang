using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 年假延期申请
    /// </summary>
    public interface IHolidayDelay : IBusinessObjectBase , IDocument, IApprove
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
        /// 审批流水号
        /// </summary>
        System.Int32?  ApproveNoteEntry { get; set; }
        
        /// <summary>
        /// 延期理由
        /// </summary>
        System.String  Cause { get; set; }
        
        /// <summary>
        /// 截止时间
        /// </summary>
        System.DateTime  StopDate { get; set; }
        
        /// <summary>
        /// 天数
        /// </summary>
        System.Decimal  Days { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String  Attachment { get; set; }

        /// <summary>
        /// 是否HR作废
        /// </summary>
        Enumerator.emYesOrNo ISHRCancel { get; set; }

        /// <summary>
        /// HR作废理由
        /// </summary>
        System.String HRCancelReason { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}