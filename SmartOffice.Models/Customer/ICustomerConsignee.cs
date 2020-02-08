using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 客户收货人表
    /// </summary>
    public interface ICustomerConsignee : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 客户编码
        /// </summary>
        System.String  CustCode { get; set; }
        
        /// <summary>
        /// 收货人
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 电话
        /// </summary>
        System.String  Tel { get; set; }
        
        /// <summary>
        /// 地址
        /// </summary>
        System.String  Address { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}