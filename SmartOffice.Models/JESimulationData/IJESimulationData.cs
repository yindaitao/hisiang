using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 报销财务费用确认
    /// </summary>
    public interface IJESimulationData : IBusinessObjectBase, ISimple
    {
        #region properties

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String InvCompanyId { get; set; }

        /// <summary>
        /// 单据类型
        /// </summary>
        System.String ObjType { get; set; }

        /// <summary>
        /// 单据号
        /// </summary>
        System.Int32 DocEntry { get; set; }

        /// <summary>
        /// 编码
        /// </summary>
        System.String AcctCode { get; set; }

        /// <summary>
        /// 名称
        /// </summary>
        System.String AcctName { get; set; }

        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal? Debit { get; set; }

        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal? Credit { get; set; }

        /// <summary>
        /// 现金流
        /// </summary>
        Enumerator.emYesOrNo CashFlow { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}