using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅报销申请
    /// </summary>
    public interface IBusinessTravelRequest : IBusinessObjectBase , IDocument, IApprove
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
        System.Int32?  ApprovalCount { get; set; }
        
        /// <summary>
        /// 报销日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        /// <summary>
        /// 出差事由
        /// </summary>
        System.String  Reasons { get; set; }
        
        /// <summary>
        /// 出差天数
        /// </summary>
        System.Decimal  Days { get; set; }

        ///// <summary>
        ///// 出差补贴金额
        ///// </summary>
        //System.Decimal  AllowanceAmount { get; set; }

        /// <summary>
        /// 标记审批中
        /// </summary>
        Enumerator.emYesOrNo  _IsApproving { get; set; }
        
        /// <summary>
        /// 支付方式
        /// </summary>
        Enumerator.emPayType  PayType { get; set; }

        /// <summary>
        /// 是否冲借款
        /// </summary>
        Enumerator.emYesOrNo IsRepaymentBorrow { get; set; }

        /// <summary>
        /// 是否冲应付款
        /// </summary>
        Enumerator.emYesOrNo IsRepaymentAccountsPayable { get; set; }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  FinalState { get; set; }
        
        /// <summary>
        /// 报销金额
        /// </summary>
        System.Decimal  ReimbursementAmount { get; set; }
        
        /// <summary>
        /// 冲销总额
        /// </summary>
        System.Decimal  WriteOffAmount { get; set; }
        
        /// <summary>
        /// 需支付金额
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
        /// 开户银行
        /// </summary>
        System.String  Bank { get; set; }
        
        /// <summary>
        /// 开户名
        /// </summary>
        System.String  AccountName { get; set; }
        
        /// <summary>
        /// 账号
        /// </summary>
        System.String  AccountCode { get; set; }
        
        /// <summary>
        /// 币种
        /// </summary>
        System.String  Currency { get; set; }
        
        /// <summary>
        /// 报销类型
        /// </summary>
        Enumerator.emReimbursementType  ReimbursementType { get; set; }
        
        /// <summary>
        /// 分摊类型
        /// </summary>
        Enumerator.emShareType?  ShareType { get; set; }
        
        /// <summary>
        /// 费用类型Code
        /// </summary>
        System.String  CostTypeCode { get; set; }
        
        /// <summary>
        /// 费用类型名称
        /// </summary>
        System.String  CostTypeName { get; set; }
        
        /// <summary>
        /// 费用类型类型
        /// </summary>
        System.String  CostTypeType { get; set; }

        /// <summary>
        /// 私人费用人Id
        /// </summary>
        System.String EmployeePersonId { get; set; }

        /// <summary>
        /// 私人费用人名称
        /// </summary>
        System.String EmployeePersonName { get; set; }

        /// <summary>
        /// 支付水单
        /// </summary>
        System.String  Attachments { get; set; }
        
        /// <summary>
        /// 付款日期
        /// </summary>
        System.DateTime? PayDate { get; set; }

        /// <summary>
        /// 出差单号
        /// </summary>
        System.Int32 TripEntry { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 差旅费申请明细集合
        /// </summary>
        IBusinessTravelRequestLines BusinessTravelRequestLines { get; }
		
        /// <summary>
        /// 差旅费报销冲销借款明细集合
        /// </summary>
        IBusinessTravelRequestRepaymentLines BusinessTravelRequestRepaymentLines { get; }
		
        /// <summary>
        /// 差旅费报销分摊指定明细集合
        /// </summary>
        IBusinessTravelRequestDividingLines BusinessTravelRequestDividingLines { get; }
		
        /// <summary>
        /// 文件管理明细集合
        /// </summary>
        IBusinessTravelRequestAttLines BusinessTravelRequestAttLines { get; }

        /// <summary>
        /// 差旅费报销冲应付款明细集合
        /// </summary>
        IBusinessTravelRequestAccountsPayableLines BusinessTravelRequestAccountsPayableLines { get; }

        #endregion
    }
}