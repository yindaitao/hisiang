using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 税码
    /// </summary>
    public interface IVat : IBusinessObjectBase , IMasterData, IUsed
    {
        #region properties


        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String Creator { get; set; }

        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String Updator { get; set; }

        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 税率
        /// </summary>
        System.Decimal  Rate { get; set; }
        
        /// <summary>
        /// 是否可用
        /// </summary>
        Enumerator.emYesOrNo?  IsDisable { get; set; }
        
        /// <summary>
        /// 发票类型
        /// </summary>
        Enumerator.emInvoiceType?  InvoiceType { get; set; }
        
        /// <summary>
        /// 税种
        /// </summary>
        Enumerator.emVatCategory?  VatCategory { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}