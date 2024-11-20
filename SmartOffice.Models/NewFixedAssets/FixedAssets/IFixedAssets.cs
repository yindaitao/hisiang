using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 资产主数据
    /// </summary>
    public interface IFixedAssets : IBusinessObjectBase , IMasterData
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
        /// 资产代码
        /// </summary>
        System.String  AssetCode { get; set; }
        
        /// <summary>
        /// 资产名称
        /// </summary>
        System.String  AssetName { get; set; }
        
        /// <summary>
        /// 外文名称
        /// </summary>
        System.String  ForeignName { get; set; }

        /// <summary>
        /// 资产类别
        /// </summary>
        Enumerator.emAssetType AssetTypeCode { get; set; }

        /// <summary>
        /// 资产状态
        /// </summary>
        Enumerator.emDocStatus DocStatus { get; set; }
        
        /// <summary>
        /// 资产类别
        /// </summary>
        System.String  AssetTypeName { get; set; }
        
        /// <summary>
        /// 数量
        /// </summary>
        System.Int32?  Qty { get; set; }
        
        /// <summary>
        /// 资本化日期
        /// </summary>
        System.DateTime?  CapData { get; set; }
        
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
        /// 剩余年限
        /// </summary>
        System.Int32?  RemainLife { get; set; }
        
        /// <summary>
        /// 存放位置
        /// </summary>
        System.String  Location { get; set; }


        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String InvCompanyId { get; set; }

        /// <summary>
        /// 记账公司
        /// </summary>
        System.String InvCompanyName { get; set; }

        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String InvOrganizationCode { get; set; }

        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String InvOrganizationName { get; set; }

        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String BaseType { get; set; }

        /// <summary>
        /// 基础单据
        /// </summary>
        System.Int32 BaseEntry { get; set; }

        /// <summary>
        /// ref
        /// </summary>
        System.String  ref1 { get; set; }
        
        /// <summary>
        /// ref
        /// </summary>
        System.String  ref2 { get; set; }
        
        /// <summary>
        /// ref
        /// </summary>
        System.String  ref3 { get; set; }
        
        /// <summary>
        /// ref
        /// </summary>
        System.String  ref4 { get; set; }
        
        /// <summary>
        /// ref
        /// </summary>
        System.String  ref5 { get; set; }

        /// <summary>
        /// 费用类型Code
        /// </summary>
        System.String CostTypeCode { get; set; }

        /// <summary>
        /// 费用类型名称
        /// </summary>
        System.String CostTypeName { get; set; }

        /// <summary>
        /// 费用类型类型
        /// </summary>
        System.String CostTypeType { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 资产图片存储集合
        /// </summary>
        IFixedAssetImageLines FixedAssetImageLines { get; }

        /// <summary>
        /// 折旧运行明细集合
        /// </summary>
        IFixedAssetDepreclationLines FixedAssetDepreclationLines { get; }

        /// <summary>
        ///分摊明细集合
        /// </summary>
        IFixedAssetDividingLines FixedAssetDividingLines { get; }

        #endregion
    }
}