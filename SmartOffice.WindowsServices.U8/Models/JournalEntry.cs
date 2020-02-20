using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.WindowsServices.U8.Models
{
    /// <summary>
    /// 凭证
    /// </summary>
    public class JournalEntry
    {
        /// <summary>
        /// 会计年度
        /// </summary>
        public string fiscal_year { get; set; }

        /// <summary>
        /// 会计期间
        /// </summary>
        public string accounting_period { get; set; }

        /// <summary>
        /// 凭证号
        /// </summary>
        public string voucher_id { get; set; }

        /// <summary>
        /// 单据日期
        /// </summary>
        public DateTime date { get; set; }

        /// <summary>
        /// 制单人
        /// </summary>
        public string enter { get; set; }

        public IList<JournalEntryLine> Lines { get; set; }
    }
}
