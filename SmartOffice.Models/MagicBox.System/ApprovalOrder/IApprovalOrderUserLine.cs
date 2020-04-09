using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批单据状态-审批步骤-审批人记录表
    /// </summary>
    public interface IApprovalOrderUserLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 审批阶段行
        /// </summary>
        System.Int32  ParentLineNum { get; set; }
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32?  ApprovalNoteEntry { get; set; }
        
        /// <summary>
        /// 审批人
        /// </summary>
        System.Int32  Approver { get; set; }
        
        /// <summary>
        /// 审批人
        /// </summary>
        System.String  ApproverName { get; set; }
        
        /// <summary>
        /// 审批状态
        /// </summary>
        MagicBoxEnumerator.emApproveStatus  ApproveStatus { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}