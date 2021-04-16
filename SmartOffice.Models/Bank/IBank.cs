using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 账户信息
    /// </summary>
    public interface IBank : IBusinessObjectBase , IMasterData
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
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 简码
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 银行
        /// </summary>
        System.String  BankName { get; set; }
        
        /// <summary>
        /// 账户
        /// </summary>
        System.String  Account { get; set; }
        
        /// <summary>
        /// 开户名
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 标识
        /// </summary>
        System.String  Identify { get; set; }
        
        /// <summary>
        /// 币种
        /// </summary>
        System.String  Currency { get; set; }
        
        /// <summary>
        /// 备用金账户
        /// </summary>
        Enumerator.emYesOrNo  IsPettyCash { get; set; }

        /// <summary>
        /// 凭证编码规则-收
        /// </summary>
        System.String VoucherRoleI { get; set; }

        /// <summary>
        /// 凭证编码规则-支
        /// </summary>
        System.String VoucherRoleO { get; set; }

        /// <summary>
        /// 记账公司Id
        /// </summary>
        System.String InvCompanyId { get; set; }

        /// <summary>
        /// 记账公司
        /// </summary>
        System.String InvCompanyName { get; set; }

        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String InvOrganizationCode { get; set; }

        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String InvOrganizationName { get; set; }

        /// <summary>
        /// 银行财资客户号
        /// </summary>
        System.String BankFinanceCode { get; set; }

        /// <summary>
        /// 银行财资单位代码
        /// </summary>
        System.String BankCorpCode { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}