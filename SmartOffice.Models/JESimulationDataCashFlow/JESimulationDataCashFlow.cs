using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 报销财务费用确认
    /// </summary>
    public class JESimulationDataCashFlow : JESimulationData, IJESimulationDataCashFlow
    {
        /// <summary>
        /// 报销财务费用确认
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "JESimulationDataCashFlow")]
        public override string TableName
        {
            get { return "JESimulationDataCashFlow"; }
        }
        #region properties

        /// <summary>
        /// 现金流
        /// </summary>
        [PropertyMapping(FieldName = "CashItem", DbType = typeof(String))]
        public System.String CashItem
        {
            get { return this.GetPropertyValue<System.String>("CashItem"); }
            set { this.SetPropertyValue<System.String>("CashItem", value); }
        }

        /// <summary>
        /// 现金流
        /// </summary>
        [PropertyMapping(FieldName = "CashConten", DbType = typeof(String))]
        public System.String CashConten
        {
            get { return this.GetPropertyValue<System.String>("CashConten"); }
            set { this.SetPropertyValue<System.String>("CashConten", value); }
        }

        #endregion
        #region Collection

        #endregion
        /// <summary>
        /// 报销财务费用确认构造函数
        /// </summary>
        public JESimulationDataCashFlow()
        {

        }
    }
}
