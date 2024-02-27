using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 分摊指定明细
    /// </summary>
    public interface IFixedAssetDividingLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 资产编码
        /// </summary>
        System.String  AssetCode { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal?  Amount { get; set; }
        
        /// <summary>
        /// 数量
        /// </summary>
        System.Int32?  Count { get; set; }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }
        
        /// <summary>
        /// 分摊人Id
        /// </summary>
        System.String  EmployeeId { get; set; }
        
        /// <summary>
        /// 分摊人名称
        /// </summary>
        System.String  EmployeeName { get; set; }
        
        /// <summary>
        /// 发生日期
        /// </summary>
        System.DateTime?  DocDate { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}