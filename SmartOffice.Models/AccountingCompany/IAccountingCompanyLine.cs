using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 支付方式明细
    /// </summary>
    public interface IAccountingCompanyLine : IBusinessObjectBase , IMasterDataLine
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
        System.String  PaymentCode { get; set; }
        
        /// <summary>
        /// 支付方式名称
        /// </summary>
        System.String  PaymentName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}