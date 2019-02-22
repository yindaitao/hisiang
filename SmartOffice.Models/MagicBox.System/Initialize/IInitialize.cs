using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 初始化
    /// </summary>
    public interface IInitialize : IBusinessObjectBase , IMasterData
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
        /// 公司名称
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 系统货币
        /// </summary>
        System.String  Currency { get; set; }
        
        /// <summary>
        /// 数量小数位数
        /// </summary>
        System.Int32?  QuantitySize { get; set; }
        
        /// <summary>
        /// 价格小数位数
        /// </summary>
        System.Int32?  PriceSize { get; set; }
        
        /// <summary>
        /// 金额小数位数
        /// </summary>
        System.Int32?  BalanceSize { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}