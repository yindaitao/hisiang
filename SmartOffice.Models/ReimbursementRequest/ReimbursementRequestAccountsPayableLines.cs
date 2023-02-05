using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲应付款明细集合
    /// </summary>
    public class ReimbursementRequestAccountsPayableLines : BusinessObjectListBase<IReimbursementRequest, ReimbursementRequestAccountsPayableLine>, IReimbursementRequestAccountsPayableLines
    {
        /// <summary>
        /// 普通报销冲应付款明细集合构造函数
        /// </summary>
        public ReimbursementRequestAccountsPayableLines(IReimbursementRequest parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ReimbursementRequestAccountsPayableLine New()
        {
            var line = new ReimbursementRequestAccountsPayableLine();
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
