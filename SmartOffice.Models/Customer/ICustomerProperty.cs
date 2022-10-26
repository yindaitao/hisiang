using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 业务伙伴-属性
    /// </summary>
    public interface ICustomerProperty : IBusinessObjectBase , IMasterDataLine
    {
        #region properties

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 客户编码
        /// </summary>
        System.String  CustCode { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  PropertyCode { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  PropertyName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}