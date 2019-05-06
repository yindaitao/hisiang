using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 还款明细行集合
    /// </summary>
    public class RepaymentLines : BusinessObjectListBase<IRepayment, RepaymentLine>, IRepaymentLines
    {
        /// <summary>
        /// 还款明细行集合构造函数
        /// </summary>
        public RepaymentLines(IRepayment parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override RepaymentLine New()
        {
            var line = new RepaymentLine();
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
