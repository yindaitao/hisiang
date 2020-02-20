using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.WindowsServices.U8.Models
{
    /// <summary>
    /// 现金流量表
    /// </summary>
    public class JournalEntryLineCashFlow
    {

        #region cash_flow_statement 现金流量表

        /// <summary>
        /// 现金流量项目
        /// </summary>
        public string cash_item { get; set; }


        /// <summary>
        /// 借方金额
        /// </summary>
        public decimal natural_debit_currency { get; set; }


        /// <summary>
        /// 贷方金额
        /// </summary>
        public decimal natural_credit_currency { get; set; }

        #endregion

    }
}
