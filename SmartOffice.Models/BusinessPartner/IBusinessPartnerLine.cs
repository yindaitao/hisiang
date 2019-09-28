using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 银行账户明细表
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
        System.String  BankName { get; set; }
        
        /// <summary>
        /// 账户
        /// </summary>
        System.String  Account { get; set; }
        
        /// <summary>
        /// 开户名
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 标识
        /// </summary>
        System.String  Identify { get; set; }
        
        /// <summary>
        /// 币种
        /// </summary>
        System.String  Currency { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}