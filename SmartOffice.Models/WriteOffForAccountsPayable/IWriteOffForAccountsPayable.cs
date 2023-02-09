using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 应付款明细
    /// </summary>
    public interface IWriteOffForAccountsPayable : IBusinessObjectBase , ISimple
    {
        #region properties
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32  DocEntry { get; set; }
        
        /// <summary>
        /// 创建人Id
        /// </summary>
        System.Int32  CreatorId { get; set; }
        
        /// <summary>
        /// 创建时间
        /// </summary>
        System.DateTime  CreateDate { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 借款单号
        /// </summary>
        System.String AccountsPayableEntry { get; set; }
        
        /// <summary>
        /// 还款金额
        /// </summary>
        System.Decimal  Amount { get; set; }

        /// <summary>
        /// 冲销单号
        /// </summary>
        System.String RepayNum { get; set; }

        /// <summary>
        /// 冲销单对应出纳单
        /// </summary>
        System.String CashNum { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}