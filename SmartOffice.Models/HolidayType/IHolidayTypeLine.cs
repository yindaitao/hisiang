using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 职位福利待遇
    /// </summary>
    public interface IHolidayTypeLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 司龄最小
        /// </summary>
        System.Int32?  Min { get; set; }
        
        /// <summary>
        /// 司龄最大
        /// </summary>
        System.Int32?  Max { get; set; }
        
        /// <summary>
        /// 角色编码
        /// </summary>
        System.String  RoleId { get; set; }
        
        /// <summary>
        /// 角色名称
        /// </summary>
        System.String  RoleName { get; set; }
        
        /// <summary>
        /// 休假天数
        /// </summary>
        System.Decimal  Value { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}