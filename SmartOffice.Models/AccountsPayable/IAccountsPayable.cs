using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 应付款单
    /// </summary>
    public interface IAccountsPayable : IBusinessObjectBase , IDocument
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
        /// 单据日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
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
        /// 需支付金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 未清金额
        /// </summary>
        System.Decimal?  OpenAmount { get; set; }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }

        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String InvCompanyId { get; set; }

        /// <summary>
        /// 记账公司
        /// </summary>
        System.String InvCompanyName { get; set; }


        /// <summary>
        /// 是否记账
        /// </summary>
        Enumerator.emYesOrNo IsJE { get; set; }

        /// <summary>

        /// <summary>
        /// 财务凭证号
        /// </summary>
        System.String JournalEntry { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}