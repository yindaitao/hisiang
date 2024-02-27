using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 折旧运行明细
    /// </summary>
    public interface IView_Depreclation : IBusinessObjectBase , ISimple
    {
        #region properties
        

        /// <summary>
        /// 资产类别
        /// </summary>
        Enumerator.emAssetType AssetTypeCode { get; set; }
      
        /// <summary>
        /// 资产代码
        /// </summary>
        System.String ItemCode { get; set; }
        
        /// <summary>
        /// 资产名称
        /// </summary>
        System.String ItemName { get; set; }

        /// <summary>
        /// 费用名称
        /// </summary>
        System.String CostTypeCode { get; set; }

        /// <summary>
        /// 费用名称
        /// </summary>
        System.String CostTypeName { get; set; }

        /// <summary>
        /// 原值
        /// </summary>
        System.Decimal  APC { get; set; }
        
        /// <summary>
        /// 折旧
        /// </summary>
        System.Decimal  OrDpAcc { get; set; }
        
        /// <summary>
        /// 残值
        /// </summary>
        System.Decimal  SalvageVal { get; set; }
        
        /// <summary>
        /// 折旧开始日期
        /// </summary>
        System.DateTime?  DprStartData { get; set; }
        
        /// <summary>
        /// 折旧结束日期
        /// </summary>
        System.DateTime?  DprEndData { get; set; }
        
        /// <summary>
        /// 使用年限
        /// </summary>
        System.Int32?  UsefulLife { get; set; }
        
        /// <summary>
        /// 折旧运行日期
        /// </summary>
        System.String DepreclationDate { get; set; }
        
        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }
        
        /// <summary>
        /// 折旧金额
        /// </summary>
        System.Decimal  DepreciationAmount { get; set; }

        /// <summary>
        /// 结转金额
        /// </summary>
        System.Decimal CarryoverAmount { get; set; }

        /// <summary>
        /// 行状态
        /// </summary>
        System.String LineStatus { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}