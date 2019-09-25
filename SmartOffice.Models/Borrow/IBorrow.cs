using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 借款单
    /// </summary>
    public interface IBorrow : IBusinessObjectBase , IDocument, IApprove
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
        /// 还款时间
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
        /// 单据还款状态
        /// </summary>
        Enumerator.emItemStatus  ItemStatus { get; set; }
        
        /// <summary>
        /// 未清金额
        /// </summary>
        System.Decimal  OpenAmount { get; set; }
        
        /// <summary>
        /// 已清金额
        /// </summary>
        System.Decimal  CloseAmount { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 是否还款
        /// </summary>
        Enumerator.emYesOrNo  isBack { get; set; }
        
        /// <summary>
        /// 还款说明
        /// </summary>
        System.String  BackRemark { get; set; }
        
        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据
        /// </summary>
        System.Int32?  BaseEntry { get; set; }
        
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

        #endregion
    }
}