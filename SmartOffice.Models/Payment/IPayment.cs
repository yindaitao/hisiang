using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 付款单
    /// </summary>
    public interface IPayment : IBusinessObjectBase, IDocument, IApprove
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String Updator { get; set; }
        
        /// <summary>
        /// 审批次数
        /// </summary>
        System.Int32? ApprovalCount { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }
        
        /// <summary>
        /// 其他提示
        /// </summary>
        System.String OtherTip { get; set; }


        /// <summary>
        /// 是否冲应付款
        /// </summary>
        Enumerator.emYesOrNo IsRepaymentAccountsPayable { get; set; }

        /// <summary>

        /// 最终状态
        /// </summary>
        Enumerator.emFinalState FinalState { get; set; }
        
        /// <summary>
        /// 最晚付款日期
        /// </summary>
        System.DateTime DocDate { get; set; }
        
        /// <summary>
        /// 业务伙伴编码
        /// </summary>
        System.String BPCode { get; set; }
        
        /// <summary>
        /// 业务伙伴名称
        /// </summary>
        System.String BPName { get; set; }
        
        /// <summary>
        /// 开户银行
        /// </summary>
        System.String Bank { get; set; }
        
        /// <summary>
        /// 开户名
        /// </summary>
        System.String AccountName { get; set; }
        
        /// <summary>
        /// 账号
        /// </summary>
        System.String AccountCode { get; set; }
        
        /// <summary>
        /// 币种
        /// </summary>
        System.String Currency { get; set; }
        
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
        
        /// <summary>
        /// 合同Id
        /// </summary>
        System.Int32? ContractEntry { get; set; }
        
        /// <summary>
        /// 合同编码
        /// </summary>
        System.String ContractCode { get; set; }
        
        /// <summary>
        /// 合同名称
        /// </summary>
        System.String ContractName { get; set; }
        
        /// <summary>
        /// 合同条款
        /// </summary>
        System.String ContractTerm { get; set; }
        
        /// <summary>
        /// 类型
        /// </summary>
        Enumerator.emReimbursementType?  ReimbursementType { get; set; }
        
        /// <summary>
        /// 分摊类型
        /// </summary>
        Enumerator.emShareType?  ShareType { get; set; }
        
        /// <summary>
        /// 支付方式
        /// </summary>
        Enumerator.emPayType  PayType { get; set; }

        /// <summary>
        /// 支付方式代码
        /// </summary>
        System.String PaymentTypeCode { get; set; }

        /// <summary>
        /// 支付方式名称
        /// </summary>
        System.String PaymentTypeName { get; set; }

        /// <summary>
        /// 是否需要开票
        /// </summary>
        Enumerator.emYesOrNo Invoice { get; set; }

        /// <summary>
        /// 是否先票后款
        /// </summary>
        Enumerator.emYesOrNo InvoiceFirst { get; set; }

        /// <summary>
        /// 需支付金额
        /// </summary>
        System.Decimal Amount { get; set; }

        /// <summary>
        /// 原币金额
        /// </summary>
        System.Decimal FcMoney { get; set; }

        /// <summary>
        /// 手续费币种
        /// </summary>
        System.String FcCurrency { get; set; }

        /// <summary>
        /// 兑换汇率
        /// </summary>
        System.Decimal ExchRate { get; set; }

        /// <summary>
        /// 汇兑损益
        /// </summary>
        System.Decimal ExchangeLoss { get; set; }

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
        System.String BaseEntry { get; set; }
        
        /// <summary>
        /// 支付方式
        /// </summary>
        Enumerator.emPaymentType? PaymentType { get; set; }
        
        /// <summary>
        /// 凭证号
        /// </summary>
        System.String VoucherNo { get; set; }
        
        /// <summary>
        /// 付款日期
        /// </summary>
        System.DateTime? PayDate { get; set; }
        
        /// <summary>
        /// 受理银行
        /// </summary>
        System.String BankCode { get; set; }
        
        /// <summary>
        /// 受理银行
        /// </summary>
        System.String BankName { get; set; }
        
        /// <summary>
        /// 银行账户
        /// </summary>
        System.String BankAccount { get; set; }
        
        /// <summary>
        /// 手续费币种
        /// </summary>
        System.String CommiessionCurrency { get; set; }
        
        /// <summary>
        /// 手续费
        /// </summary>
        System.Decimal? Commiession { get; set; }
        
        /// <summary>
        /// 支付水单
        /// </summary>
        System.String Attachments { get; set; }
       
        /// <summary>
        /// 是否记账
        /// </summary>
        Enumerator.emYesOrNo IsJE { get; set; }
        
        /// <summary>
        /// 财务凭证号
        /// </summary>
        System.String JournalEntry { get; set; }
        
        /// <summary>
        /// 发票类型
        /// </summary>
        System.String VatCode { get; set; }
        
        /// <summary>
        /// 发票类型名称
        /// </summary>
        System.String VatName { get; set; }
        
        /// <summary>
        /// 税率
        /// </summary>
        System.Decimal? VatRate { get; set; }
       
        /// <summary>
        /// 发票日期
        /// </summary>
        System.DateTime? InvoiceDate { get; set; }
        
        /// <summary>
        /// 发票号
        /// </summary>
        System.String InvoiceNo { get; set; }
        
        /// <summary>
        /// 单据张数
        /// </summary>
        System.Int32 InvoiceQty { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String Enclosure { get; set; }
        
        /// <summary>
        /// 发票附件名称
        /// </summary>
        System.String EnclosureName { get; set; }
        
        /// <summary>
        /// 后补发票
        /// </summary>
        Enumerator.emYesOrNo IsWaitInvoice { get; set; }

        /// <summary>
        /// 财务类型号
        /// </summary>
        System.Int32? FinModelEntry { get; set; }

        /// <summary>
        /// 私人费用人Id
        /// </summary>
        System.String EmployeePersonId { get; set; }

        /// <summary>
        /// 私人费用人名称
        /// </summary>
        System.String EmployeePersonName { get; set; }

        /// <summary>
        /// 往来科目
        /// </summary>
        System.String CurrentAco { get; set; }


        #endregion

        #region Collection

        /// <summary>
        /// 付款单明细集合
        /// </summary>
        IPaymentDetailLines PaymentDetailLines { get; }
		
        /// <summary>
        /// 付款申请分摊指定明细集合
        /// </summary>
        IPaymentDividingLines PaymentDividingLines { get; }
		
        /// <summary>
        /// 文件管理明细集合
        /// </summary>
        IPaymentAttLines PaymentAttLines { get; }



        /// <summary>
        /// 冲应付款明细集合
        /// </summary>
        IPaymentAccountsPayableLines PaymentAccountsPayableLines { get; }

        #endregion
    }
}