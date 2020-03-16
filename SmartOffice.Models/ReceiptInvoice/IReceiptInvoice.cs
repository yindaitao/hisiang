using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款开票
    /// </summary>
    public interface IReceiptInvoice : IBusinessObjectBase , IDocument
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
        /// 审批次数
        /// </summary>
        System.Int32?  ApprovalCount { get; set; }
        
        /// <summary>
        /// 标记审批中
        /// </summary>
        Enumerator.emYesOrNo  _IsApproving { get; set; }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  FinalState { get; set; }
        
        /// <summary>
        /// 申请日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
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
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 开票状态
        /// </summary>
        Enumerator.emInvoiceStatus  InvoiceStatus { get; set; }
        
        /// <summary>
        /// 开票类型
        /// </summary>
        Enumerator.emInvoiceTP?  isFirstMoney { get; set; }
        
        /// <summary>
        /// 客户编码
        /// </summary>
        System.String  BPCode { get; set; }
        
        /// <summary>
        /// 客户编码名称
        /// </summary>
        System.String  BPName { get; set; }
        
        /// <summary>
        /// 总计
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 未清金额
        /// </summary>
        System.Decimal  OpenAmount { get; set; }
        
        /// <summary>
        /// 开票公司
        /// </summary>
        System.String  BranchId { get; set; }
        
        /// <summary>
        /// 开票公司名称
        /// </summary>
        System.String  BranchName { get; set; }
        
        /// <summary>
        /// 发票类型
        /// </summary>
        Enumerator.emInvoice  InvoiceType { get; set; }
        
        /// <summary>
        /// 发票抬头
        /// </summary>
        System.String  InvoiceTitle { get; set; }
        
        /// <summary>
        /// 纳税人识别号
        /// </summary>
        System.String  TaxNo { get; set; }
        
        /// <summary>
        /// 注册地址
        /// </summary>
        System.String  AddressTel { get; set; }
        
        /// <summary>
        /// 开户行
        /// </summary>
        System.String  Bank { get; set; }
        
        /// <summary>
        /// 账号
        /// </summary>
        System.String  CardNo { get; set; }
        
        /// <summary>
        /// 发票备注
        /// </summary>
        System.String  InvoiceRemarks { get; set; }
        
        /// <summary>
        /// 快递单号
        /// </summary>
        System.String  ExpressNo { get; set; }
        
        /// <summary>
        /// 快递地址
        /// </summary>
        System.String  ExpressAddress { get; set; }
        
        /// <summary>
        /// 联系人
        /// </summary>
        System.String  ExpressContact { get; set; }
        
        /// <summary>
        /// 电话
        /// </summary>
        System.String  ExpressTel { get; set; }
        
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
        /// 完结日期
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
        /// 发票明细集合
        /// </summary>
        IReceiptInvoiceLines ReceiptInvoiceLines { get; }
		
        /// <summary>
        /// 收款开票行 - 来源单据集合
        /// </summary>
        IReceiptInvoiceSources ReceiptInvoiceSources { get; }
		
        /// <summary>
        /// 收款开票行 - 发票项目集合
        /// </summary>
        IReceiptInvoiceInvoiceItems ReceiptInvoiceInvoiceItems { get; }
		
        #endregion
    }
}