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
    public class V_PaymentLines : BusinessObjectListBase<IV_Payment, V_PaymentLine>, IV_PaymentLines
    {
        /// <summary>
        /// 付款明细集合构造函数
        /// </summary>
        public V_PaymentLines(IV_Payment parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override V_PaymentLine New()
        {
            var line = new V_PaymentLine();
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
