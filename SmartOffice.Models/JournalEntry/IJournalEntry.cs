using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 记账凭证
    /// </summary>
    public interface IJournalEntry : IBusinessObjectBase , IDocument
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
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 会计年度
        /// </summary>
        System.String  Year { get; set; }
        
        /// <summary>
        /// 会计期间
        /// </summary>
        System.String  Period { get; set; }
        
        /// <summary>
        /// 凭证号
        /// </summary>
        System.String  VoucherNo { get; set; }
        
        /// <summary>
        /// 单据日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        /// <summary>
        /// 制单人
        /// </summary>
        System.String  Enter { get; set; }

        /// <summary>
        /// 附件数
        /// </summary>
        System.Int32? JeBills { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 记账凭证行集合
        /// </summary>
        IJournalEntryLines JournalEntryLines { get; }
		
        #endregion
    }
}