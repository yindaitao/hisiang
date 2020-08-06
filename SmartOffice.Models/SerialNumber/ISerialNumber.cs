using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models.Models
{
    /// <summary>
    /// 序列号
    /// </summary>
    public interface ISerialNumber : IBusinessObjectBase, IMasterData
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
        /// 业务类型
        /// </summary>
        System.String BusinessType { get; set; }

        /// <summary>
        /// 年份
        /// </summary>
        System.String Year { get; set; }

        /// <summary>
        /// 月份
        /// </summary>
        System.String Month { get; set; }

        /// <summary>
        /// 序号
        /// </summary>
        System.String SerialNo { get; set; }

        /// <summary>
        /// 业务对象
        /// </summary>
        System.String BusinessObjType { get; set; }

        /// <summary>
        /// 重新流水
        /// </summary>
        Enumerator.emRefreshBy RefreshBy { get; set; }

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 序号位数
        /// </summary>
        System.Int32 FormatCount { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}