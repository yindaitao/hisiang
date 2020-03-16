using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务凭证现金流
    /// </summary>
    public interface IJESimulationDataCashFlow : IBusinessObjectBase, IJESimulationData
    {
        #region properties

        /// <summary>
        /// 现金流
        /// </summary>
        System.String CashItem { get; set; }


        /// <summary>
        /// 现金流
        /// </summary>
        System.String CashConten { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}