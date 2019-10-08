using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 还款单
    /// </summary>
    public interface IRepayment : IBusinessObjectBase , IDocument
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
        /// 审批次数
        /// </summary>
        System.Int32  ApprovalCount { get; set; }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  FinalState { get; set; }
        
        /// <summary>
        /// 审批意见
        /// </summary>
        System.String  ApproveComments { get; set; }
        
        /// <summary>
        /// 审批流水号
        /// </summary>
        System.Int32?  ApproveNoteEntry { get; set; }
        
        /// <summary>
        /// 标记审批中
        /// </summary>
        Enumerator.emYesOrNo  _IsApproving { get; set; }
        
        /// <summary>
        /// 还款方式
        /// </summary>
        Enumerator.emRePayType  RePayType { get; set; }
        
        /// <summary>
        /// 还款金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 还款日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 所属公司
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
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 是否复核
        /// </summary>
        Enumerator.emIsRepaymentBorrow  IsInspectAgain { get; set; }
        
        /// <summary>
        /// 复核人Id
        /// </summary>
        System.Int32?  InspectUserId { get; set; }
        
        /// <summary>
        /// 复核人名称
        /// </summary>
        System.String  InspectUserName { get; set; }
        
        /// <summary>
        /// 支付方式
        /// </summary>
        Enumerator.emPaymentType  PaymentType { get; set; }
        
        /// <summary>
        /// 凭证号
        /// </summary>
        System.String  VoucherNo { get; set; }
        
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
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 还款明细行集合
        /// </summary>
        IRepaymentLines RepaymentLines { get; }
		
        #endregion
    }
}