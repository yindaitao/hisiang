using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 客户开票信息表
    /// </summary>
    public interface ICustomerInvoice : IBusinessObjectBase , IMasterDataLine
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
        /// 公司名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 纳税人识别号
        /// </summary>
        System.String  UniqueCode { get; set; }
        
        /// <summary>
        /// 地址
        /// </summary>
        System.String  Address { get; set; }
        
        /// <summary>
        /// 电话
        /// </summary>
        System.String  Tel { get; set; }
        
        /// <summary>
        /// 开户行
        /// </summary>
        System.String  Bank { get; set; }
        
        /// <summary>
        /// 银行账号
        /// </summary>
        System.String  Account { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}