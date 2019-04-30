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
    public class RepaymentRequestLines : BusinessObjectListBase<IRepaymentRequest, RepaymentRequestLine>, IRepaymentRequestLines
    {
        /// <summary>
        /// 还款明细行集合构造函数
        /// </summary>
        public RepaymentRequestLines(IRepaymentRequest parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override RepaymentRequestLine New()
        {
            var line = new RepaymentRequestLine();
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
