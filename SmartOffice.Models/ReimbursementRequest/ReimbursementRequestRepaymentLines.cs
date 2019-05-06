using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲销借款明细集合
    /// </summary>
    public class ReimbursementRequestRepaymentLines : BusinessObjectListBase<IReimbursementRequest, ReimbursementRequestRepaymentLine>, IReimbursementRequestRepaymentLines
    {
        /// <summary>
        /// 普通报销冲销借款明细集合构造函数
        /// </summary>
        public ReimbursementRequestRepaymentLines(IReimbursementRequest parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ReimbursementRequestRepaymentLine New()
        {
            var line = new ReimbursementRequestRepaymentLine();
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
