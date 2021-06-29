using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 支付方式明细
    /// </summary>
    public interface IAccountingCompanyPaymentTypeLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  ACCode { get; set; }
        
        /// <summary>
        /// 行状态
        /// </summary>
        Enumerator.emLineStatus  LineStatus { get; set; }
        
        /// <summary>
        /// 关闭
        /// </summary>
        Enumerator.emYesOrNo  Closed { get; set; }
        
        /// <summary>
        /// 取消
        /// </summary>
        Enumerator.emYesOrNo  Canceled { get; set; }
        
        /// <summary>
        /// 支付方式代码
        /// </summary>
        System.String PaymentTypeCode { get; set; }
        
        /// <summary>
        /// 支付方式名称
        /// </summary>
        System.String PaymentTypeName { get; set; }

        /// <summary>
        /// 支出默认
        /// </summary>
        Enumerator.emYesOrNo PaymentDefault { get; set; }

        /// <summary>
        /// 收入默认
        /// </summary>
        Enumerator.emYesOrNo CollectionDefault { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}