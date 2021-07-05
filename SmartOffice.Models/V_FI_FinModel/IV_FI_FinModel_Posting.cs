using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务类型-过账规则
    /// </summary>
    public interface IV_FI_FinModel_Posting : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 摘要
        /// </summary>
        System.String  Abstract { get; set; }
        
        /// <summary>
        /// 摘要取数公式
        /// </summary>
        System.String  AbstractForm { get; set; }
        
        /// <summary>
        /// 科目代码
        /// </summary>
        System.String  ActCode { get; set; }
        
        /// <summary>
        /// 科目名称
        /// </summary>
        System.String  ActName { get; set; }
        
        /// <summary>
        /// 科目取数公式
        /// </summary>
        System.String  ActCodeForm { get; set; }
        
        /// <summary>
        /// 借贷方向
        /// </summary>
        Enumerator.emDeCr  DeCr { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.String  Amount { get; set; }
        
        /// <summary>
        /// 金额取数公式
        /// </summary>
        System.String  AmountForm { get; set; }
        
        /// <summary>
        /// 科目币种
        /// </summary>
        System.String  Currency { get; set; }
        
        /// <summary>
        /// 金额取数公式
        /// </summary>
        System.String  CurrencyForm { get; set; }
        
        /// <summary>
        /// 外币金额
        /// </summary>
        System.String  FcMoney { get; set; }
        
        /// <summary>
        /// 外币金额取数公式
        /// </summary>
        System.String  FcMoneyFrom { get; set; }
        
        /// <summary>
        /// 汇率取数公式
        /// </summary>
        System.String  ExchRateFrom { get; set; }
        
        /// <summary>
        /// 数量
        /// </summary>
        System.String  Quantity { get; set; }
        
        /// <summary>
        /// 数量取数公式
        /// </summary>
        System.String  QuantityFrom { get; set; }
        
        /// <summary>
        /// 客户代码
        /// </summary>
        System.String  Custom { get; set; }
        
        /// <summary>
        /// 客户名称
        /// </summary>
        System.String  CustomName { get; set; }
        
        /// <summary>
        /// 客户代码公式
        /// </summary>
        System.String  CustomFrom { get; set; }
        
        /// <summary>
        /// 供应商代码
        /// </summary>
        System.String  Vendor { get; set; }
        
        /// <summary>
        /// 客户名称
        /// </summary>
        System.String  VendorName { get; set; }
        
        /// <summary>
        /// 供应商代码公式
        /// </summary>
        System.String  VendorFrom { get; set; }
        
        /// <summary>
        /// 个人代码
        /// </summary>
        System.String  Indivi { get; set; }
        
        /// <summary>
        /// 个人代码公式
        /// </summary>
        System.String  IndiviFrom { get; set; }
        
        /// <summary>
        /// 部门代码
        /// </summary>
        System.String  DeptCode { get; set; }
        
        /// <summary>
        /// 部门代码公式
        /// </summary>
        System.String  DeptCodeFrom { get; set; }
        
        /// <summary>
        /// 辅助项代码
        /// </summary>
        System.String  PrjCode { get; set; }
        
        /// <summary>
        /// 辅助项代码公式
        /// </summary>
        System.String  PrjCodeFrom { get; set; }

        /// <summary>
        /// 是否往来科目
        /// </summary>
        //Enumerator.emYesOrNo CurrentAcco { get; set; }

        /// <summary>
        /// 行参考1
        /// </summary>
        System.String  LineRef1 { get; set; }
        
        /// <summary>
        /// 行参考2
        /// </summary>
        System.String  LineRef2 { get; set; }
        
        /// <summary>
        /// 行参考3
        /// </summary>
        System.String  LineRef3 { get; set; }
        
        /// <summary>
        /// 行参考4
        /// </summary>
        System.String  LineRef4 { get; set; }
        
        /// <summary>
        /// 行参考5
        /// </summary>
        System.String  LineRef5 { get; set; }


        /// <summary>
        /// 结算方式
        /// </summary>
        System.String SettType { get; set; }
        /// <summary>
        /// 结算方式名称
        /// </summary>
        System.String SettTypeName { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}