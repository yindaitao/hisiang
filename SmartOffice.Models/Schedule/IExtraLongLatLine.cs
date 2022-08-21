using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 其他打卡位置经纬度
    /// </summary>
    public interface IExtraLongLatLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 排班编码
        /// </summary>
        System.String  ScheduleCode { get; set; }
        
        /// <summary>
        /// 经度
        /// </summary>
        System.String  Longitude { get; set; }
        
        /// <summary>
        /// 纬度
        /// </summary>
        System.String  Latitude { get; set; }
        
        /// <summary>
        /// 限制半径
        /// </summary>
        System.Decimal?  LimitRadius { get; set; }

        /// <summary>
        /// 是否计算饭补
        /// </summary>
        Enumerator.emYesOrNo IsMealAllowance { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}