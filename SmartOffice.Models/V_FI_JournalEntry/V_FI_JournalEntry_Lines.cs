using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务凭证-行表集合
    /// </summary>
    public class V_FI_JournalEntry_Lines : BusinessObjectListBase<IV_FI_JournalEntry, V_FI_JournalEntry_Line>, IV_FI_JournalEntry_Lines
    {
        /// <summary>
        /// 财务凭证-行表集合构造函数
        /// </summary>
        public V_FI_JournalEntry_Lines(IV_FI_JournalEntry parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override V_FI_JournalEntry_Line New()
        {
            var line = new V_FI_JournalEntry_Line();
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
				
                return ralation;
            }
        }
    }
}
