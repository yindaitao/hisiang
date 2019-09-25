using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅费申请
    /// </summary>
    public interface IBusinesstravel : IBusinessObjectBase , IDocument, IApprove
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
        /// 标记审批中
        /// </summary>
        Enumerator.emYesOrNo _IsApproving { get; set; }

        /// <summary>
        /// 出差事由
        /// </summary>
        System.String  Reasons { get; set; }
        
        /// <summary>
        /// 出差天数
        /// </summary>
        System.Decimal  Days { get; set; }
        
        /// <summary>
        /// 支付方式
        /// </summary>
        Enumerator.emPayType  PayType { get; set; }
        
        /// <summary>
        /// 账号
        /// </summary>
        System.String  AccountNumber { get; set; }
        
        /// <summary>
        /// 受理单位(银行)
        /// </summary>
        System.String  AcceptingUnit { get; set; }
        
        /// <summary>
        /// 是否冲借款
        /// </summary>
        Enumerator.emIsRepaymentBorrow  IsRepaymentBorrow { get; set; }
        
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
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  FinalState { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }

        /// <summary>
        /// 出差补贴金额
        /// </summary>
        System.Decimal AllowanceAmount { get; set; }


        /// <summary>
        /// 冲销总额
        /// </summary>
        System.Decimal  RepaymentAmount { get; set; }
        
        /// <summary>
        /// 预借金额
        /// </summary>
        System.Decimal  BorrowAmount { get; set; }
        
        /// <summary>
        /// 补领金额
        /// </summary>
        System.Decimal  ReceiveAmount { get; set; }
        
        /// <summary>
        /// 退还金额
        /// </summary>
        System.Decimal  ReturnAmount { get; set; }
        
        /// <summary>
        /// 报销类型
        /// </summary>
        Enumerator.emItemType  ItemType { get; set; }
        
        /// <summary>
        /// 分摊类型
        /// </summary>
        Enumerator.emFenTanType?  FenTanType { get; set; }
        
        /// <summary>
        /// 图片路径
        /// </summary>
        System.String  Imgs { get; set; }
        
        /// <summary>
        /// 报销日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        /// <summary>
        /// 报销类型
        /// </summary>
        System.String  ReimbursementTypeCode { get; set; }
        
        /// <summary>
        /// 报销类型名称
        /// </summary>
        System.String  ReimbursementTypeName { get; set; }
        
        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据
        /// </summary>
        System.Int32?  BaseEntry { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }


        /// <summary>
        /// 审批次数
        /// </summary>
        System.Int32 ApprovalCount { get; set; }

        /// <summary>
        /// 原始单据编号
        /// </summary>
        System.Int32? OriginalDocEntry { get; set; }

        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 所属公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 收款公司Id
        /// </summary>
        System.String  PayToCompanyId { get; set; }
        
        /// <summary>
        /// 收款公司
        /// </summary>
        System.String  PayToCompanyName { get; set; }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }
        
        /// <summary>
        /// 费用类型Code
        /// </summary>
        System.String  CostTypeCode { get; set; }
        
        /// <summary>
        /// 费用类型名称
        /// </summary>
        System.String  CostTypeName { get; set; }
        
        /// <summary>
        /// 所属部门
        /// </summary>
        System.String  InvDepartment { get; set; }

        /// <summary>
        /// 凭证号
        /// </summary>
        System.String VoucherNo { get; set; }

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

        #endregion
        #region Collection

        /// <summary>
        /// 差旅费申请明细集合
        /// </summary>
        IBusinesstravelLines BusinesstravelLines { get; }
		
        /// <summary>
        /// 差旅费报销冲销借款明细集合
        /// </summary>
        IBusinesstravelRepaymentLines BusinesstravelRepaymentLines { get; }
		
        /// <summary>
        /// 差旅费报销分摊指定明细集合
        /// </summary>
        IBusinesstravelDividingLines BusinesstravelDividingLines { get; }
		
        #endregion
    }
}