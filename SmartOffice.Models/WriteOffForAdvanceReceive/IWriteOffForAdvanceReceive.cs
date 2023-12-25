using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 预收款冲销明细
    /// </summary>
    public interface IWriteOffForAdvanceReceive : IBusinessObjectBase, ISimple
    {
        #region properties

        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32 DocEntry { get; set; }

        /// <summary>
        /// 创建人Id
        /// </summary>
        System.Int32 CreatorId { get; set; }

        /// <summary>
        /// 创建时间
        /// </summary>
        System.DateTime CreateDate { get; set; }

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 部门编码
        /// </summary>
        System.String OrganizationCode { get; set; }

        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String InvCompanyId { get; set; }

        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String InvOrganizationCode { get; set; }

        /// <summary>
        /// 预收款单号
        /// </summary>
        System.String AdvanceReceiveEntry { get; set; }

        /// <summary>
        /// 预收款申请单号
        /// </summary>
        System.String AdvanceReceiveDocNum { get; set; }

        /// <summary>
        /// 冲销金额
        /// </summary>
        System.Decimal Amount { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}