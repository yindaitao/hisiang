using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 还款单
    /// </summary>
    public interface IRepayment : IBusinessObjectBase , IDocument, IApprove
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
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  FinalState { get; set; }

        /// <summary>
        /// 还款方式
        /// </summary>
        System.String RePayType { get; set; }

        /// <summary>
        /// 还款方式名称
        /// </summary>
        System.String RePayTypeName { get; set; }

        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 还款金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 冲销总额
        /// </summary>
        System.Decimal  RepaymentAmount { get; set; }
        
        /// <summary>
        /// 图片路径
        /// </summary>
        System.String  Imgs { get; set; }
        
        /// <summary>
        /// 图片名称
        /// </summary>
        System.String  ImgName { get; set; }
        
        /// <summary>
        /// 还款日期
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
        /// 凭证号
        /// </summary>
        System.String VoucherNo { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 还款明细行集合
        /// </summary>
        IRepaymentLines RepaymentLines { get; }
		
        #endregion
    }
}