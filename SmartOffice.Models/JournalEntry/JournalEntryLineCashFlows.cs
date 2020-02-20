using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 记账凭证行-现金流集合
    /// </summary>
    public class JournalEntryLineCashFlows : BusinessObjectListBase<IJournalEntryLine, JournalEntryLineCashFlow>, IJournalEntryLineCashFlows
    {
        /// <summary>
        /// 记账凭证行-现金流集合构造函数
        /// </summary>
        public JournalEntryLineCashFlows(IJournalEntryLine parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override JournalEntryLineCashFlow New()
        {
            var line = new JournalEntryLineCashFlow();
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
				
                ralation.Add("LineNum", "ParentLineNum");
				
                return ralation;
            }
        }
    }
}
