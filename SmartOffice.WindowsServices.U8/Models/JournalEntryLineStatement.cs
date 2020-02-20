using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.WindowsServices.U8.Models
{
    /// <summary>
    /// 科目备查簿
    /// </summary>
    public class JournalEntryLineStatement
    {
        /// <summary>
        /// 备查第一条记录
        /// </summary>
        public string i_id { get; set; }

        /// <summary>
        /// 项目名称及其值，同一记录有多个item
        /// </summary>
        public IList<string> name { get; set; }
    }
}
