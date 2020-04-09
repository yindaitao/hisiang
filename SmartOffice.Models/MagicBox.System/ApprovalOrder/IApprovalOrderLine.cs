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
        /// 临时插入阶段
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isTemp { get; set; }
        
        /// <summary>
        /// 审批阶段
        /// </summary>
        System.String  ApprovalStage { get; set; }
        
        /// <summary>
        /// 审批数量
        /// </summary>
        System.Int32?  ApprovalQty { get; set; }
        
        /// <summary>
        /// 拒绝数量
        /// </summary>
        System.Int32?  RejectionQty { get; set; }
        
        /// <summary>
        /// 审批状态
        /// </summary>
        MagicBoxEnumerator.emApproveStatus  ApproveStatus { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 审批单据状态-审批步骤-审批人记录表集合
        /// </summary>
        IApprovalOrderUserLines ApprovalOrderUserLines { get; }
		
        #endregion
    }
}