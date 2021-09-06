using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款单
    /// </summary>
    public interface ICollection : IBusinessObjectBase , IDocument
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
        /// 审批
        /// </summary>
        Enumerator.emYesOrNo  Approve { get; set; }
        
        /// <summary>
        /// 审批状态
        /// </summary>
        Enumerator.emApproveStatus?  ApproveStatus { get; set; }
        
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
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  FinalState { get; set; }
        
        /// <summary>
        /// 单据日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        /// <summary>
        /// 业务伙伴编码
        /// </summary>
        System.String  BPCode { get; set; }
        
        /// <summary>
        /// 业务伙伴名称
        /// </summary>
        System.String  BPName { get; set; }
        
        /// <summary>
        /// 合同Id
        /// </summary>
        System.Int32?  ContractEntry { get; set; }
        
        /// <summary>
        /// 合同编码
        /// </summary>
        System.String  ContractCode { get; set; }
        
        /// <summary>
        /// 合同名称
        /// </summary>
        System.String  ContractName { get; set; }
        
        /// <summary>
        /// 合同条款
        /// </summary>
        System.String  ContractTerm { get; set; }
        
        /// <summary>
        /// 支付方式
        /// </summary>
        Enumerator.emPayType  PayType { get; set; }
        
        /// <summary>
        /// 是否需要开票
        /// </summary>
        Enumerator.emYesOrNo IsOpneInvoice { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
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
        /// 支付方式
        /// </summary>
        Enumerator.emCollectionType?  CollectionType { get; set; }
        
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
        System.Decimal?  Commiession { get; set; }
        
        /// <summary>
        /// 支付水单
        /// </summary>
        System.String  Attachments { get; set; }
        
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
		
        /// <summary>
        /// 收款开票单据集合
        /// </summary>
        ICollectionSources CollectionSources { get; }
		
        #endregion
    }
}