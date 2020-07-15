using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 银行对账单
    /// </summary>
    public interface IBankAccount : IBusinessObjectBase , IDocument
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
        /// 所属公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 银行及科目
        /// </summary>
        Enumerator.emAccountCode? AccountCode { get; set; }
        
        /// <summary>
        /// 单据日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        /// <summary>
        /// 制单人
        /// </summary>
        System.String  Enter { get; set; }

        /// <summary>
        /// 币种
        /// </summary>
        System.String Currency { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 银行对账单行集合
        /// </summary>
        IBankAccountLines BankAccountLines { get; }
		
        #endregion
    }
}