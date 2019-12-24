using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 借款单
    /// </summary>
    public interface IBorrow : IBusinessObjectBase , IDocument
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
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 审批意见
        /// </summary>
        System.String  ApproveComments { get; set; }
        
        /// <summary>
        /// 审批流水号
        /// </summary>
        System.Int32?  ApproveNoteEntry { get; set; }
        
        /// <summary>
        /// 审批次数
        /// </summary>
        System.Int32?  ApprovalCount { get; set; }
        
        /// <summary>
        /// 标记审批中
        /// </summary>
        Enumerator.emYesOrNo  _IsApproving { get; set; }
        
        /// <summary>
        /// 支付方式
        /// </summary>
        Enumerator.emPayType  PayType { get; set; }
        
        /// <summary>
        /// 备用金账户
        /// </summary>
        Enumerator.emYesOrNo  IsPettyCash { get; set; }
        
        /// <summary>
        /// 备用金来源账户编码
        /// </summary>
        System.String  PettyCashFromCode { get; set; }
        
        /// <summary>
        /// 备用金来源账户名称
        /// </summary>
        System.String  PettyCashFromName { get; set; }
        
        /// <summary>
        /// 备用金账户编码
        /// </summary>
        System.String  PettyCashCode { get; set; }
        
        /// <summary>
        /// 备用金账户名称
        /// </summary>
        System.String  PettyCashName { get; set; }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  FinalState { get; set; }
        
        /// <summary>
        /// 预计还款时间
        /// </summary>
        System.DateTime?  BackDate { get; set; }
        
        /// <summary>
        /// 费用类型Code
        /// </summary>
        System.String  CostTypeCode { get; set; }
        
        /// <summary>
        /// 费用类型名称
        /// </summary>
        System.String  CostTypeName { get; set; }
        
        /// <summary>
        /// 记账公司Id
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
        /// 未清金额
        /// </summary>
        System.Decimal  OpenAmount { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 支付方式
        /// </summary>
        Enumerator.emPaymentType?  PaymentType { get; set; }
        
        /// <summary>
        /// 凭证号
        /// </summary>
        System.String  VoucherNo { get; set; }
        
        /// <summary>
        /// 付款日期
        /// </summary>
        System.DateTime?  PayDate { get; set; }
        
        /// <summary>
        /// 受理银行
        /// </summary>
        System.String  BankCode { get; set; }
        
        /// <summary>
        /// 受理银行
        /// </summary>
        System.String  BankName { get; set; }
        
        /// <summary>
        /// 银行账户
        /// </summary>
        System.String  BankAccount { get; set; }
        
        /// <summary>
        /// 手续费币种
        /// </summary>
        System.String  CommiessionCurrency { get; set; }
        
        /// <summary>
        /// 手续费
        /// </summary>
        System.Decimal  Commiession { get; set; }
        
        /// <summary>
        /// 支付水单
        /// </summary>
        System.String  Attachments { get; set; }
        
        /// <summary>
        /// 单据还款状态
        /// </summary>
        Enumerator.emItemStatus  ItemStatus { get; set; }
        
        /// <summary>
        /// 是否记账
        /// </summary>
        Enumerator.emYesOrNo  IsJE { get; set; }
        
        /// <summary>
        /// 财务凭证号
        /// </summary>
        System.String  JournalEntry { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}