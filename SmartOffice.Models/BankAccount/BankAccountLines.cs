using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 银行对账单行集合
    /// </summary>
    public class BankAccountLines : BusinessObjectListBase<IBankAccount, BankAccountLine>, IBankAccountLines
    {
        /// <summary>
        /// 银行对账单行集合构造函数
        /// </summary>
        public BankAccountLines(IBankAccount parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override BankAccountLine New()
        {
            var line = new BankAccountLine();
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
