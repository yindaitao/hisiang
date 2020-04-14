using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 奖励
    /// </summary>
    public interface IReward : IBusinessObjectBase , IDocument, IApprove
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
        /// 被奖励人Id
        /// </summary>
        System.Int32?  RewardId { get; set; }
        
        /// <summary>
        /// 被奖励人名称
        /// </summary>
        System.String  RewardName { get; set; }
        
        /// <summary>
        /// 标题
        /// </summary>
        System.String  Subject { get; set; }
        
        /// <summary>
        /// 内容
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 奖励方式
        /// </summary>
        Enumerator.emRewardType  RewardType { get; set; }
        
        /// <summary>
        /// 金额/数量
        /// </summary>
        System.Decimal?  AmountAndQuantity { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String  Attachment { get; set; }
        
        /// <summary>
        /// 附件路径
        /// </summary>
        System.String  FilePath { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}