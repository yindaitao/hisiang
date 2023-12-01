using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 借款冲销明细
    /// </summary>
    public interface IWriteOffForBorrow : IBusinessObjectBase , ISimple
    {
        #region properties
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32  DocEntry { get; set; }

        /// <summary>
        /// 单据编码
        /// </summary>
        System.String DocNum { get; set; }

        /// <summary>
        /// 出纳单号
        /// </summary>
        System.String BaseNum { get; set; }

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
        /// 所属公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 借款单号
        /// </summary>
        System.String  BorrowEntry { get; set; }
        
        /// <summary>
        /// 借款申请单号
        /// </summary>
        System.String  BorrowRequestEntry { get; set; }
        
        /// <summary>
        /// 还款金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}