using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 任务（一般是从监听获取数据）
    /// </summary>
    public interface ITasks : IBusinessObjectBase , ISimple
    {
        #region properties
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32  DocEntry { get; set; }
        
        /// <summary>
        /// 创建人Id
        /// </summary>
        System.Int32  CreatorId { get; set; }
        
        /// <summary>
        /// 创建时间
        /// </summary>
        System.DateTime  CreateDate { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 业务类型
        /// </summary>
        System.String  BusinessType { get; set; }
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.String  BusinessOrderNo { get; set; }
        
        /// <summary>
        /// 是否处理
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  IsHandle { get; set; }
        
        /// <summary>
        /// 处理时间
        /// </summary>
        System.DateTime  HandleDate { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}