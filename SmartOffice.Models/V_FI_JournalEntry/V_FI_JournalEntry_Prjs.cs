using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务凭证-辅助项行集合
    /// </summary>
    public class V_FI_JournalEntry_Prjs : BusinessObjectListBase<IV_FI_JournalEntry_Line, V_FI_JournalEntry_Prj>, IV_FI_JournalEntry_Prjs
    {
        /// <summary>
        /// 财务凭证-辅助项行集合构造函数
        /// </summary>
        public V_FI_JournalEntry_Prjs(IV_FI_JournalEntry_Line parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override V_FI_JournalEntry_Prj New()
        {
            var line = new V_FI_JournalEntry_Prj();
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
