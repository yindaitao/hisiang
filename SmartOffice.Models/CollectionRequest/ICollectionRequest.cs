using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款申请
    /// </summary>
    public interface ICollectionRequest : IBusinessObjectBase , IDocument, IApprove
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
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  FinalState { get; set; }
        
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
        /// 单据日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        /// <summary>
        /// 业务伙伴编码
        /// </summary>
        System.String  CustCode { get; set; }
        
        /// <summary>
        /// 业务伙伴名称
        /// </summary>
        System.String  CustName { get; set; }
        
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
        /// 开票类型
        /// </summary>
        Enumerator.emInvoiceTP  isFirstMoney { get; set; }
        
        /// <summary>
        /// 是否需要开票
        /// </summary>
        Enumerator.emYesOrNo  Invoice { get; set; }
        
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
        /// 支付水单
        /// </summary>
        System.String  Attachments { get; set; }
        
        /// <summary>
        /// 收款日期（财务处理后）
        /// </summary>
        System.DateTime?  PayDate { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 发票信息集合
        /// </summary>
        ICollectionRequestLines CollectionRequestLines { get; }
		
        #endregion
    }
}