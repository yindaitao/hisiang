using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批单据状态
    /// </summary>
    public interface IApprovalOrder : IBusinessObjectBase , IDocument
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
        /// 业务类型
        /// </summary>
        System.String  BusinessType { get; set; }
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.String  BusinessOrderNo { get; set; }

        /// <summary>
        /// 审批模板
        /// </summary>
        System.String Template { get; set; }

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
        /// 最后审批人
        /// </summary>
        System.Int32?  Approver { get; set; }

        /// <summary>
        /// 最后审批人
        /// </summary>
        System.String ApproverName { get; set; }

        /// <summary>
        /// 审批状态
        /// </summary>
        MagicBoxEnumerator.emApproveStatus  ApproveStatus { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 审批单据状态-审批步骤记录表集合
        /// </summary>
        IApprovalOrderLines ApprovalOrderLines { get; }
		
        #endregion
    }
}