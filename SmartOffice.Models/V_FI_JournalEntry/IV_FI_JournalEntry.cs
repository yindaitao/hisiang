using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务凭证
    /// </summary>
    public interface IV_FI_JournalEntry : IBusinessObjectBase , IDocument, IApprove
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
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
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
        /// 数据源
        /// </summary>
        Enumerator.emDataSource  DataSource { get; set; }
        
        /// <summary>
        /// 源单据编码
        /// </summary>
        System.Int32?  BaseEntry { get; set; }
        
        /// <summary>
        /// 源单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 凭证类型
        /// </summary>
        System.String  JeType { get; set; }
        
        /// <summary>
        /// 凭证类型名称
        /// </summary>
        System.String  JeTypeName { get; set; }
        
        /// <summary>
        /// 凭证编号
        /// </summary>
        System.String  JeNo { get; set; }
        
        /// <summary>
        /// 凭证日期
        /// </summary>
        System.DateTime  JeDate { get; set; }
        
        /// <summary>
        /// 会计年度
        /// </summary>
        System.Int32  AcctYear { get; set; }
        
        /// <summary>
        /// 会计期间
        /// </summary>
        System.Int32  AcctPeriod { get; set; }
        
        /// <summary>
        /// 附件数
        /// </summary>
        System.Int32?  JeBills { get; set; }
        
        /// <summary>
        /// 凭证扩展分类
        /// </summary>
        Enumerator.emJeExtType  JeExtType { get; set; }
        
        /// <summary>
        /// 凭证冲销类型
        /// </summary>
        Enumerator.emJeRecType  JeRecType { get; set; }
        
        /// <summary>
        /// 打印次数
        /// </summary>
        System.Int32  PrintedCount { get; set; }
        
        /// <summary>
        /// 审批人ID
        /// </summary>
        System.Int32?  Approver { get; set; }
        
        /// <summary>
        /// 当前审批人
        /// </summary>
        System.String  ApproverName { get; set; }
        
        /// <summary>
        /// 记账人
        /// </summary>
        System.Int32?  Tallyer { get; set; }
        
        /// <summary>
        /// 记账人名称
        /// </summary>
        System.String  TallyerName { get; set; }
        
        /// <summary>
        /// 记账标识
        /// </summary>
        Enumerator.emYesOrNo  Posted { get; set; }
        
        /// <summary>
        /// 摘要
        /// </summary>
        System.String  Abstract { get; set; }

        /// <summary>
        /// 财务类型号
        /// </summary>
        System.Int32? FinModelEntry { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 财务凭证-行表集合
        /// </summary>
        IV_FI_JournalEntry_Lines FI_JournalEntry_Lines { get; }
		
        #endregion
    }
}