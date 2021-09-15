using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 付款开票
    /// </summary>
    public interface IPaymentInvoice : IBusinessObjectBase , IDocument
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
        System.Decimal?  OpenAmount { get; set; }
        
        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 完结日期
        /// </summary>
        System.DateTime?  PayDate { get; set; }
        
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
        IPaymentInvoiceLines PaymentInvoiceLines { get; }
		
        /// <summary>
        /// 付款开票行 - 来源单据集合
        /// </summary>
        IPaymentInvoiceSources PaymentInvoiceSources { get; }
		
        #endregion
    }
}