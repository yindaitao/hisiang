using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 银行对账单行
    /// </summary>
    public interface IBankAccountLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 流水号
        /// </summary>
        System.String  SerialNum { get; set; }
        
        /// <summary>
        /// 交易日期
        /// </summary>
        System.DateTime?  BusinessDate { get; set; }
        
        /// <summary>
        /// 交易时间
        /// </summary>
        System.String  BusinessTime { get; set; }
        
        /// <summary>
        /// 对方账号
        /// </summary>
        System.String  OtherAccont { get; set; }
        
        /// <summary>
        /// 对方户名
        /// </summary>
        System.String  OtherAccontName { get; set; }
        
        /// <summary>
        /// 摘要
        /// </summary>
        System.String  AbstractContent { get; set; }
        
        /// <summary>
        /// 借方金额
        /// </summary>
        System.Decimal?  Debit { get; set; }
        
        /// <summary>
        /// 贷方金额
        /// </summary>
        System.Decimal?  Credit { get; set; }
        
        /// <summary>
        /// 余额
        /// </summary>
        System.Decimal?  Balance { get; set; }

        /// <summary>
        /// 币种
        /// </summary>
        System.String Currency { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}