using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 发票信息
    /// </summary>
    public interface IPaymentLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 发票类型
        /// </summary>
        System.String  VatCode { get; set; }
        
        /// <summary>
        /// 发票类型名称
        /// </summary>
        System.String  VatName { get; set; }
        
        /// <summary>
        /// 税率
        /// </summary>
        System.Decimal  VatRate { get; set; }
        
        /// <summary>
        /// 发票号
        /// </summary>
        System.String  VatEntity { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 单据张数
        /// </summary>
        System.Int32  Count { get; set; }
        
        /// <summary>
        /// 图片名称
        /// </summary>
        System.String  ImgName { get; set; }
        
        /// <summary>
        /// 图片路径
        /// </summary>
        System.String  Imgs { get; set; }
        
        /// <summary>
        /// 开票日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}