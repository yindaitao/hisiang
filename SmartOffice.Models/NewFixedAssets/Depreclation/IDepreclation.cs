using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models.Models
{
    /// <summary>
    /// 折旧运行
    /// </summary>
    public interface IDepreclation : IBusinessObjectBase , IDocument
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 其他提示
        /// </summary>
        System.String  OtherTip { get; set; }
        
        /// <summary>
        /// 会计期间
        /// </summary>
        System.String  AccTime { get; set; }
        
        /// <summary>
        /// 资产编码
        /// </summary>
        System.String  ItemCode { get; set; }
        
        /// <summary>
        /// 资产名称
        /// </summary>
        System.String  ItemName { get; set; }
        
        /// <summary>
        /// 折旧金额
        /// </summary>
        System.Decimal  Bank { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}