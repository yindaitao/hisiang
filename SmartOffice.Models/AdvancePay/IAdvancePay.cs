using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 预支申请
    /// </summary>
    public interface IAdvancePay : IBusinessObjectBase , IDocument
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
        /// 标记审批中
        /// </summary>
        Enumerator.emYesOrNo  _IsApproving { get; set; }
        
        /// <summary>
        /// 支付方式
        /// </summary>
        Enumerator.emPayType  PayType { get; set; }
        
        /// <summary>
        /// 预支支付方式
        /// </summary>
        System.String  AdvancePayType { get; set; }
        
        /// <summary>
        /// 预支支付方式名称
        /// </summary>
        System.String  AdvancePayTypeName { get; set; }
        
        /// <summary>
        /// 账号
        /// </summary>
        System.String  AccountNumber { get; set; }
        
        /// <summary>
        /// 受理单位(银行)
        /// </summary>
        System.String  AcceptingUnit { get; set; }
        
        /// <summary>
        /// 预支日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  FinalState { get; set; }
        
        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据
        /// </summary>
        System.Int32?  BaseEntry { get; set; }
        
        /// <summary>
        /// 图片名称
        /// </summary>
        System.String  ImgName { get; set; }
        
        /// <summary>
        /// 图片路径
        /// </summary>
        System.String  Imgs { get; set; }
        
        /// <summary>
        /// 预支时间
        /// </summary>
        System.DateTime?  AdvancePayDate { get; set; }
        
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
        /// 收款公司Id
        /// </summary>
        System.String  PayToCompanyId { get; set; }
        
        /// <summary>
        /// 收款公司
        /// </summary>
        System.String  PayToCompanyName { get; set; }
        
        /// <summary>
        /// 预支单据状态
        /// </summary>
        Enumerator.emItemStatus  ItemStatus { get; set; }
        
        /// <summary>
        /// 剩余金额
        /// </summary>
        System.Decimal  OpenAmount { get; set; }
        
        /// <summary>
        /// 消耗金额
        /// </summary>
        System.Decimal  CloseAmount { get; set; }
        
        /// <summary>
        /// 剩余数量
        /// </summary>
        System.Decimal  OpenCount { get; set; }
        
        /// <summary>
        /// 消耗数量
        /// </summary>
        System.Decimal  CloseCount { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 是否付款
        /// </summary>
        Enumerator.emYesOrNo  isPay { get; set; }
        
        /// <summary>
        /// 用途说明
        /// </summary>
        System.String  Instructions { get; set; }
        
        /// <summary>
        /// 指定使用范围
        /// </summary>
        Enumerator.emAdvanceUseLimitType  AdvanceUseLimitType { get; set; }
        
        /// <summary>
        /// 预支使用范围
        /// </summary>
        System.String  AdvanceUseLimit { get; set; }
        
        /// <summary>
        /// 预支使用范围名称
        /// </summary>
        System.String  AdvanceUseLimitName { get; set; }
        
        /// <summary>
        /// 发票类型
        /// </summary>
        System.String  VatCode { get; set; }
        
        /// <summary>
        /// 发票类型名称
        /// </summary>
        System.String  VatName { get; set; }
        
        /// <summary>
        /// 税率
        /// </summary>
        System.Decimal  VatRate { get; set; }
        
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

        #endregion
        #region Collection

        /// <summary>
        /// 预支申请-权限用户集合
        /// </summary>
        IAdvancePayOriginators AdvancePayOriginators { get; }
		
        /// <summary>
        /// 预支申请明细集合
        /// </summary>
        IAdvancePayLines AdvancePayLines { get; }
		
        #endregion
    }
}