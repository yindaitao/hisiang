using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 合同
    /// </summary>
    public interface IContract : IBusinessObjectBase , IDocument, IApprove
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
        /// 审批流水号
        /// </summary>
        System.Int32?  ApproveNoteEntry { get; set; }
        
        /// <summary>
        /// 业务类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 简码
        /// </summary>
        System.String  CustShortName { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  CustName { get; set; }
        
        /// <summary>
        /// 简码
        /// </summary>
        System.String  ShortName { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  BPName { get; set; }
        
        /// <summary>
        /// 总金额
        /// </summary>
        System.Decimal  SumAmount { get; set; }
        
        /// <summary>
        /// 税率类型
        /// </summary>
        System.String  VatCode { get; set; }
        
        /// <summary>
        /// 税率类型名称
        /// </summary>
        System.String  VatName { get; set; }
        
        /// <summary>
        /// 税率
        /// </summary>
        System.Decimal  VatRate { get; set; }
        
        /// <summary>
        /// 合同编号
        /// </summary>
        System.String  ContractCode { get; set; }
        
        /// <summary>
        /// 合同名称
        /// </summary>
        System.String  ContractName { get; set; }
        
        /// <summary>
        /// 合同签订时间
        /// </summary>
        System.DateTime?  RegDate { get; set; }
        
        /// <summary>
        /// 合同类型
        /// </summary>
        System.String  ContractType { get; set; }
        
        /// <summary>
        /// 合同状态
        /// </summary>
        Enumerator.emContractStatus?  ContractStatus { get; set; }
        
        /// <summary>
        /// 合同开始时间
        /// </summary>
        System.DateTime?  StartDate { get; set; }
        
        /// <summary>
        /// 合同结束时间
        /// </summary>
        System.DateTime?  EndDate { get; set; }
        
        /// <summary>
        /// 合同期限
        /// </summary>
        System.String  ContractLenght { get; set; }
        
        /// <summary>
        /// 甲方名称
        /// </summary>
        System.String  First { get; set; }
        
        /// <summary>
        /// 甲方签人信息
        /// </summary>
        System.String  FirstContent { get; set; }
        
        /// <summary>
        /// 乙方名称
        /// </summary>
        System.String  Second { get; set; }
        
        /// <summary>
        /// 乙方签约人信息
        /// </summary>
        System.String  SecondContent { get; set; }
        
        /// <summary>
        /// 合同条款
        /// </summary>
        System.String  ContractTerm { get; set; }
        
        /// <summary>
        /// 合同文件路径
        /// </summary>
        System.String  FilePath { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String  Attachment { get; set; }

        /// <summary>
        /// 负责人Id
        /// </summary>
        System.Int32 ChargeUserId { get; set; }

        /// <summary>
        /// 负责人名称
        /// </summary>
        System.String ChargeUserName { get; set; }

        /// <summary>
        /// 是否已收到消息
        /// </summary>
        Enumerator.emYesOrNo IsRcvMsg { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 合同付款条款集合
        /// </summary>
        IContractPaymentTerms ContractPaymentTerms { get; }
		
        #endregion
    }
}