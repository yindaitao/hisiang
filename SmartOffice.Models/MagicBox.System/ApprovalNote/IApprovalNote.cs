using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批记录
    /// </summary>
    public interface IApprovalNote : IBusinessObjectBase , IDocument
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
        /// 业务类型名称
        /// </summary>
        System.String BusinessTypeName { get; set; }

        /// <summary>
        /// 业务类型
        /// </summary>
        System.String  AssemblyName { get; set; }
        
        /// <summary>
        /// 单据主键字段
        /// </summary>
        System.String  BusinessOrderKey { get; set; }
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.String  BusinessOrderNo { get; set; }
        
        /// <summary>
        /// 发起人
        /// </summary>
        System.Int32?  Originator { get; set; }
        
        /// <summary>
        /// 模板
        /// </summary>
        System.String  Template { get; set; }
        
        /// <summary>
        /// 审批阶段
        /// </summary>
        System.String  ApprovalStage { get; set; }
        
        /// <summary>
        /// 审批人
        /// </summary>
        System.Int32?  Approver { get; set; }

        /// <summary>
        /// 审批状态
        /// </summary>
        MagicBoxEnumerator.emApproveStatus  ApproveStatus { get; set; }
        
        /// <summary>
        /// 审批时间
        /// </summary>
        System.DateTime?  ApprovalTime { get; set; }
        
        /// <summary>
        /// 审批意见
        /// </summary>
        System.String  ApprovalComments { get; set; }
        
        /// <summary>
        /// 业务对象名称
        /// </summary>
        System.String  BusinessObjectName { get; set; }
        
        /// <summary>
        /// 业务对象Model类型
        /// </summary>
        System.String  BusinessObjectType { get; set; }
        
        /// <summary>
        /// 业务对象模板路径
        /// </summary>
        System.String  BusienssObjectHtml { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}