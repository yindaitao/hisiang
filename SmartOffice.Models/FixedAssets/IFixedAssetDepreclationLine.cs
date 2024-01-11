using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 折旧运行明细
    /// </summary>
    public interface IFixedAssetDepreclationLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  AssetCode { get; set; }
        
        /// <summary>
        /// 资产名称
        /// </summary>
        System.String  AssetName { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 会计年度
        /// </summary>
        System.Int32  AcctYear { get; set; }
        
        /// <summary>
        /// 会计期间
        /// </summary>
        System.Int32  AcctPeriod { get; set; }
        
        /// <summary>
        /// 折旧金额
        /// </summary>
        System.Decimal  DepreciationAmount { get; set; }
        
        /// <summary>
        /// 结转金额
        /// </summary>
        System.Decimal  CarryoverAmount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}