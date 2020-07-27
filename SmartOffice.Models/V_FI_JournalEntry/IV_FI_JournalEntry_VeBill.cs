using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 供应商辅助核算行
    /// </summary>
    public interface IV_FI_JournalEntry_VeBill : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 凭证行标识
        /// </summary>
        System.Int32  JeLineId { get; set; }
        
        /// <summary>
        /// 源单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 凭证类型
        /// </summary>
        System.String  JeType { get; set; }
        
        /// <summary>
        /// 凭证类型名称
        /// </summary>
        System.String  JeTypeName { get; set; }
        
        /// <summary>
        /// 凭证编号
        /// </summary>
        System.String  JeNo { get; set; }
        
        /// <summary>
        /// 凭证日期
        /// </summary>
        System.DateTime  JeDate { get; set; }
        
        /// <summary>
        /// 会计年度
        /// </summary>
        System.Int32  AcctYear { get; set; }
        
        /// <summary>
        /// 会计期间
        /// </summary>
        System.Int32  AcctPeriod { get; set; }
        
        /// <summary>
        /// 摘要
        /// </summary>
        System.String  Abstract { get; set; }
        
        /// <summary>
        /// 科目代码
        /// </summary>
        System.String  ActCode { get; set; }
        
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
        /// 部门代码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 供应商
        /// </summary>
        System.String  Vendor { get; set; }
        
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
        System.String  SettType { get; set; }
        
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
        /// 发票金额
        /// </summary>
        System.Decimal  InvAmount { get; set; }
        
        /// <summary>
        /// 发票已核销金额
        /// </summary>
        System.Decimal  InvRecAmt { get; set; }
        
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
		
        #endregion
    }
}