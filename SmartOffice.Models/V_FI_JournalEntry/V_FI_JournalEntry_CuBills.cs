using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 客户辅助核算行集合
    /// </summary>
    public class V_FI_JournalEntry_CuBills : BusinessObjectListBase<IV_FI_JournalEntry_Line, V_FI_JournalEntry_CuBill>, IV_FI_JournalEntry_CuBills
    {
        /// <summary>
        /// 客户辅助核算行集合构造函数
        /// </summary>
        public V_FI_JournalEntry_CuBills(IV_FI_JournalEntry_Line parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override V_FI_JournalEntry_CuBill New()
        {
            var line = new V_FI_JournalEntry_CuBill();
            this.Add(line);
            return line;
        }
        /// <summary>
        /// 主对象与子对象的关系映射
        /// </summary>
        public override IDictionary<string, string> RelationMapping
        {
            get
            {
                var ralation = new Dictionary<string, string>();
				
                ralation.Add("DocEntry", "DocEntry");
				
                ralation.Add("LineNum", "JeLineId");
				
                return ralation;
            }
        }
    }
}
