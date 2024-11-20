using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 费用报销
    /// </summary>
    public interface IReimbursement : IBusinessObjectBase, IDocument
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
        /// 审批意见
        /// </summary>
        System.String ApproveComments { get; set; }
        
        /// <summary>
        /// 审批流水号
        /// </summary>
        System.Int32? ApproveNoteEntry { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String OrganizationName { get; set; }

        /// <summary>
        /// 资产处理
        /// </summary>
        System.String FixHandle { get; set; }

        /// <summary>
        /// 月份
        /// </summary>
        System.String InvDate { get; set; }

        /// <summary>
        /// 名称(选择私人费用时需要填)
        /// </summary>
        System.String PersonName { get; set; }

        /// <summary>
        /// 私人费用人Id
        /// </summary>
        System.String EmployeePersonId { get; set; }

        /// <summary>
        /// 私人费用人名称
        /// </summary>
        System.String EmployeePersonName { get; set; }

        /// <summary>
        /// 审批次数
        /// </summary>
        System.Int32? ApprovalCount { get; set; }
        
        /// <summary>
        /// 标记审批中
        /// </summary>
        Enumerator.emYesOrNo _IsApproving { get; set; }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState FinalState { get; set; }
        
        /// <summary>
        /// 报销日期
        /// </summary>
        System.DateTime DocDate { get; set; }
        
        /// <summary>
        /// 报销类型
        /// </summary>
        Enumerator.emReimbursementType ReimbursementType { get; set; }
        
        /// <summary>
        /// 分摊类型
        /// </summary>
        Enumerator.emShareType? ShareType { get; set; }
        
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
        /// 费用车辆Code
        /// </summary>
        System.String VehicleCode { get; set; }
        
        /// <summary>
        /// 费用车辆名称
        /// </summary>
        System.String VehicleName { get; set; }

        /// <summary>
        /// 支付方式
        /// </summary>
        Enumerator.emPayType PayType { get; set; }

        /// <summary>
        /// 是否冲应付款
        /// </summary>
        Enumerator.emYesOrNo IsRepaymentAccountsPayable { get; set; }

        /// <summary>
        /// 是否冲借款
        /// </summary>
        Enumerator.emYesOrNo IsRepaymentBorrow { get; set; }
        
        /// <summary>
        /// 是否冲预付款
        /// </summary>
        Enumerator.emYesOrNo IsRepaymentPrepay { get; set; }
        
        /// <summary>
        /// 是否冲收款
        /// </summary>
        Enumerator.emYesOrNo IsRepaymentCollect { get; set; }

        /// <summary>
        /// 是否冲收款
        /// </summary>
        Enumerator.emYesOrNo IsRepaymentReceive { get; set; }

        /// <summary>
        /// 报销金额
        /// </summary>
        System.Decimal ReimbursementAmount { get; set; }
        
        /// <summary>
        /// 冲销总额
        /// </summary>
        System.Decimal? WriteOffAmount { get; set; }
        
        /// <summary>
        /// 需支付金额
        /// </summary>
        System.Decimal Amount { get; set; }
        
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
        System.DateTime?  PayDate { get; set; }
        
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
        System.Decimal Commiession { get; set; }
        
        /// <summary>
        /// 支付水单
        /// </summary>
        System.String Attachments { get; set; }
        
        /// <summary>
        /// 未清报销金额
        /// </summary>
        System.Decimal? OpenReimbursementAmount { get; set; }
        
        /// <summary>
        /// 是否数量管理
        /// </summary>
        Enumerator.emYesOrNo IsDepleteMangement { get; set; }
        
        /// <summary>
        /// 是否记账
        /// </summary>
        Enumerator.emYesOrNo IsJE { get; set; }
        
        /// <summary>
        /// 财务凭证号
        /// </summary>
        System.String JournalEntry { get; set; }


        /// <summary>
        /// 发票操作流程备注
        /// </summary>
        System.String OperatingRemarks { get; set; }

        /// <summary>
        /// 后补发票
        /// </summary>
        Enumerator.emYesOrNo IsWaitInvoice { get; set; }
        
        /// <summary>
        /// 应付科目
        /// </summary>
        System.String PaymentAco { get; set; }

        /// <summary>
        /// 付款
        /// </summary>
        Enumerator.emYesOrNo IsPayment { get; set; }

        /// <summary>
        /// 财务类型号
        /// </summary>
        System.Int32? FinModelEntry { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 费用报销明细集合
        /// </summary>
        IReimbursementLines ReimbursementLines { get; }
		
        /// <summary>
        /// 普通报销冲销借款明细集合
        /// </summary>
        IReimbursementRepaymentLines ReimbursementRepaymentLines { get; }

        /// <summary>
        /// 普通报销冲销预付款明细集合
        /// </summary>
        IReimbursementPrepaymentLines ReimbursementPrepaymentLines { get; }

        /// <summary>
        /// 普通报销冲销收款明细集合
        /// </summary>
        IReimbursementCollectionLines ReimbursementCollectionLines { get; }
		
        /// <summary>
        /// 普通报销分摊指定明细集合
        /// </summary>
        IReimbursementDividingLines ReimbursementDividingLines { get; }
		
        /// <summary>
        /// 文件管理明细集合
        /// </summary>
        IReimbursementAttLines ReimbursementAttLines { get; }

        /// <summary>
        /// 普通报销冲应付款明细集合
        /// </summary>
        IReimbursementAccountsPayableLines ReimbursementAccountsPayableLines { get; }

        /// <summary>
        /// 普通报销冲预收款明细集合
        /// </summary>
        IReimbursementAdvanceReceiveLines ReimbursementAdvanceReceiveLines { get; }

        #endregion
    }
}