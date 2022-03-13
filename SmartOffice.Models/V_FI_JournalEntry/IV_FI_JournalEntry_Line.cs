using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务凭证-行表
    /// </summary>
    public interface IV_FI_JournalEntry_Line : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 摘要
        /// </summary>
        System.String  Abstract { get; set; }
        
        /// <summary>
        /// 科目代码
        /// </summary>
        System.String  ActCode { get; set; }
        
        /// <summary>
        /// 科目名称
        /// </summary>
        System.String  ActName { get; set; }

        /// <summary>
        /// 科目父级编码
        /// </summary>
        System.String ActCode_Father { get; set; }

        /// <summary>
        /// 是否允许录入辅助项
        /// </summary>
        Enumerator.emYesOrNo IsPrj { get; set; }

        /// <summary>
        /// 借方金额
        /// </summary>
        System.Decimal  Debit { get; set; }
        
        /// <summary>
        /// 贷方金额
        /// </summary>
        System.Decimal  Credit { get; set; }
        
        /// <summary>
        /// 科目币种
        /// </summary>
        System.String  Currency { get; set; }
        
        /// <summary>
        /// 外币金额
        /// </summary>
        System.Decimal  FcMoney { get; set; }
        
        /// <summary>
        /// 兑换汇率
        /// </summary>
        System.Decimal  ExchRate { get; set; }
        
        /// <summary>
        /// 数量
        /// </summary>
        System.Decimal  Quantity { get; set; }
        
        /// <summary>
        /// 单价
        /// </summary>
        System.Decimal  UnitPrice { get; set; }
        
        /// <summary>
        /// 部门代码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 客户
        /// </summary>
        System.String  Custom { get; set; }

        /// <summary>
        /// 客户名称
        /// </summary>
        System.String CustomName { get; set; }

        /// <summary>
        /// 供应商
        /// </summary>
        System.String  Vendor { get; set; }

        /// <summary>
        /// 供应商名称
        /// </summary>
        System.String VendorName { get; set; }

        /// <summary>
        /// 个人
        /// </summary>
        System.String  Indivi { get; set; }
        
        /// <summary>
        /// 业务日期
        /// </summary>
        System.DateTime  BillDate { get; set; }
        
        /// <summary>
        /// 票据号
        /// </summary>
        System.String  BillNum { get; set; }

        /// <summary>
        /// 结算方式
        /// </summary>
        System.String SettType { get; set; }

        /// <summary>
        /// 结算方式
        /// </summary>
        System.String SettTypeName { get; set; }

        /// <summary>
        /// 科目特征
        /// </summary>
        Enumerator.emActFeat? ActFeat { get; set; }

        /// <summary>
        /// 发票类型
        /// </summary>
        Enumerator.emInvType?  InvType { get; set; }
        
        /// <summary>
        /// 发票号码
        /// </summary>
        System.String  InvNum { get; set; }
        
        /// <summary>
        /// 发票备注
        /// </summary>
        System.String  InvDesc { get; set; }
        
        /// <summary>
        /// 发票分管部门
        /// </summary>
        System.String  InvDept { get; set; }
        
        /// <summary>
        /// 发票业务员
        /// </summary>
        System.String  InvEmp { get; set; }
        
        /// <summary>
        /// 信用期(天)
        /// </summary>
        System.Int32?  CreditDays { get; set; }
        
        /// <summary>
        /// 应收日期
        /// </summary>
        System.DateTime?  OughtDate { get; set; }

        /// <summary>
        /// 是否往来科目
        /// </summary>
        Enumerator.emYesOrNo IsCurrAcco { get; set; }

        /// <summary>
        /// 参考1
        /// </summary>
        System.String  LineRef1 { get; set; }
        
        /// <summary>
        /// 参考2
        /// </summary>
        System.String  LineRef2 { get; set; }
        
        /// <summary>
        /// 参考3
        /// </summary>
        System.String  LineRef3 { get; set; }
        
        /// <summary>
        /// 参考4
        /// </summary>
        System.String  LineRef4 { get; set; }
        
        /// <summary>
        /// 参考5
        /// </summary>
        System.String  LineRef5 { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 财务凭证-辅助项行集合
        /// </summary>
        IV_FI_JournalEntry_Prjs FI_JournalEntry_Prjs { get; }
		
        /// <summary>
        /// 客户辅助核算行集合
        /// </summary>
        IV_FI_JournalEntry_CuBills FI_JournalEntry_CuBills { get; }
		
        /// <summary>
        /// 供应商辅助核算行集合
        /// </summary>
        IV_FI_JournalEntry_VeBills FI_JournalEntry_VeBills { get; }
		
        #endregion
    }
}