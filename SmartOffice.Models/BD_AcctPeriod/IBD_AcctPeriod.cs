using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 税码
    /// </summary>
    public interface IBD_AcctPeriod : IBusinessObjectBase , IMasterData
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
        /// 会计年度
        /// </summary>
        System.Int32  AcctYear { get; set; }
        
        /// <summary>
        /// 会计期间
        /// </summary>
        System.Int32  AcctPeriod { get; set; }
        
        /// <summary>
        /// 更新时间
        /// </summary>
        System.DateTime?  BeginDateF { get; set; }
        
        /// <summary>
        /// 更新时间
        /// </summary>
        System.DateTime?  EndDateF { get; set; }
        
        /// <summary>
        /// 业务开始日期
        /// </summary>
        System.DateTime?  BeginDateB { get; set; }
        
        /// <summary>
        /// 业务结束日期
        /// </summary>
        System.DateTime?  EndDateB { get; set; }
        
        /// <summary>
        /// 月结标志-财务
        /// </summary>
        Enumerator.emYesOrNo  StatementF { get; set; }
        
        /// <summary>
        /// 月结标志-固定资产
        /// </summary>
        Enumerator.emYesOrNo  StatementFa { get; set; }
        
        /// <summary>
        /// 月结标志-业务
        /// </summary>
        Enumerator.emYesOrNo  StatementB { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}