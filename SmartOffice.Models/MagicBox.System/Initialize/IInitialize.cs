using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 初始化
    /// </summary>
    public interface IInitialize : IBusinessObjectBase, IMasterData
    {
        #region properties

        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String Creator { get; set; }

        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String Updator { get; set; }

        /// <summary>
        /// 公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 公司名称
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 每天标准工时
        /// </summary>
        System.Int32 Day { get; set; }

        /// <summary>
        /// 每周工作时间
        /// </summary>
        System.Int32 Week { get; set; }

        /// <summary>
        /// 每月工作时间
        /// </summary>
        System.Int32 Month { get; set; }

        /// <summary>
        /// 计薪开始日期
        /// </summary>
        System.Int32 StartDate { get; set; }

        /// <summary>
        /// 计薪结束日期
        /// </summary>
        System.Int32 EndDate { get; set; }

        /// <summary>
        /// 系统货币
        /// </summary>
        System.String Currency { get; set; }

        /// <summary>
        /// 数量小数位数
        /// </summary>
        System.Int32? QuantitySize { get; set; }

        /// <summary>
        /// 价格小数位数
        /// </summary>
        System.Int32? PriceSize { get; set; }

        /// <summary>
        /// 金额小数位数
        /// </summary>
        System.Int32? BalanceSize { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}