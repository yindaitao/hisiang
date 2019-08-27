using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 排班管理-人员
    /// </summary>
    public interface IScheduleLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 排班编码
        /// </summary>
        System.String  ScheduleCode { get; set; }
        
        /// <summary>
        /// 员工Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 员工
        /// </summary>
        System.String  UserName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}