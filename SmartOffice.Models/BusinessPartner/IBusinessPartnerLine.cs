using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 银行账户信息表
    /// </summary>
    public interface IBusinessPartnerLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  BPCode { get; set; }
        
        /// <summary>
        /// 简码
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 银行
        /// </summary>
        System.String  Bank { get; set; }
        
        /// <summary>
        /// 开户名
        /// </summary>
        System.String  AccountName { get; set; }
        
        /// <summary>
        /// 账号
        /// </summary>
        System.String  AccountCode { get; set; }
        
        /// <summary>
        /// 币种
        /// </summary>
        System.String  Currency { get; set; }
        
        /// <summary>
        /// 标识
        /// </summary>
        System.String  Identify { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}