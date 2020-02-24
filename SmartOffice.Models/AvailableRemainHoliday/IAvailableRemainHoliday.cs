using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 可用倒休记录
    /// </summary>
    public interface IAvailableRemainHoliday : IBusinessObjectBase , IDocument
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
        /// 用户Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 打卡用户
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 剩余量
        /// </summary>
        System.Decimal  RemainValue { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 可用倒休记录-日志集合
        /// </summary>
        IAvailableRemainHolidayLines AvailableRemainHolidayLines { get; }
		
        #endregion
    }
}