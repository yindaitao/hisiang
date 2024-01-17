using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 折旧运行
    /// </summary>
    public interface IDepreclation : IBusinessObjectBase, IDocument
    {
        #region properties

        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String Creator { get; set; }

        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String Updator { get; set; }

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 所属公司Id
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
        /// 其他提示
        /// </summary>
        System.String OtherTip { get; set; }

        /// <summary>
        /// 折旧运行日期
        /// </summary>
        System.DateTime? DepreclationDate { get; set; }

        /// <summary>
        /// 资产编码
        /// </summary>
        System.String ItemCode { get; set; }

        /// <summary>
        /// 资产名称
        /// </summary>
        System.String ItemName { get; set; }

        /// <summary>
        /// 折旧金额
        /// </summary>
        System.Decimal DepreciationAmount { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}