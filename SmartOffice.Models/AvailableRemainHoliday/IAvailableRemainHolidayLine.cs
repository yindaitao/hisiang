using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 可用倒休记录-日志
    /// </summary>
    public interface IAvailableRemainHolidayLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 申请日期
        /// </summary>
        System.DateTime  RequestDate { get; set; }
        
        /// <summary>
        /// 审批日期
        /// </summary>
        System.DateTime?  ApprovedYesDate { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}