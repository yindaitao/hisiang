using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 付款明细集合
    /// </summary>
    public class V_CashLines : BusinessObjectListBase<IV_Cash, V_CashLine>, IV_CashLines
    {
        /// <summary>
        /// 付款明细集合构造函数
        /// </summary>
        public V_CashLines(IV_Cash parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override V_CashLine New()
        {
            var line = new V_CashLine();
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
