using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 处罚
    /// </summary>
    public interface IPunish : IBusinessObjectBase , IDocument, IApprove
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
        /// 被处罚人Id
        /// </summary>
        System.Int32?  PunishId { get; set; }
        
        /// <summary>
        /// 被处罚人名称
        /// </summary>
        System.String  PunishName { get; set; }
        
        /// <summary>
        /// 标题
        /// </summary>
        System.String  Subject { get; set; }
        
        /// <summary>
        /// 内容
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 处罚类型
        /// </summary>
        Enumerator.emPunishType  PunishType { get; set; }
        
        /// <summary>
        /// 罚款金额
        /// </summary>
        System.Decimal  PunishAmount { get; set; }
        
        /// <summary>
        /// 执行期数（处罚类型为“罚月薪”时执行）
        /// </summary>
        System.Int32  ExecutePeriod { get; set; }
        
        /// <summary>
        /// 执行方式（处罚类型为“罚月薪”时执行）
        /// </summary>
        Enumerator.emExecuteMonthd?  ExecuteMonthd { get; set; }
        
        /// <summary>
        /// 执行时间（处罚类型为“罚款，罚月薪”时执行）
        /// </summary>
        Enumerator.emExecuteTime?  ExecuteTime { get; set; }
        
        /// <summary>
        /// 罚奖金的处罚方式（处罚类型为“罚款，罚月薪”时执行）
        /// </summary>
        Enumerator.emBonusType?  BonusType { get; set; }
        
        /// <summary>
        /// 比例/金额
        /// </summary>
        System.Decimal  BonusValue { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String  Attachment { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 处罚执行集合
        /// </summary>
        IPunishLines PunishLines { get; }
		
        #endregion
    }
}