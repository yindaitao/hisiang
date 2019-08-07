using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批单据状态-审批步骤记录表
    /// </summary>
    public interface IApprovalOrderLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties

        /// <summary>
        /// 审批阶段
        /// </summary>
        System.String ApprovalStage { get; set; }

        /// <summary>
        /// 发起人
        /// </summary>
        System.Int32?  Originator { get; set; }

        /// <summary>
        /// 发起人
        /// </summary>
        System.String OriginatorName { get; set; }

        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32  ApprovalNoteEntry { get; set; }

        /// <summary>
        /// 审批人
        /// </summary>
        System.Int32?  Approver { get; set; }

        /// <summary>
        /// 审批人
        /// </summary>
        System.String ApproverName { get; set; }

        /// <summary>
        /// 审批状态
        /// </summary>
        MagicBoxEnumerator.emApproveStatus  ApproveStatus { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}