using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲预付款集合
    /// </summary>
    public class ReimbursementRequestPrepaymentLines : BusinessObjectListBase<IReimbursementRequest, ReimbursementRequestPrepaymentLine>, IReimbursementRequestPrepaymentLines
    {
        /// <summary>
        /// 普通报销冲预付款集合构造函数
        /// </summary>
        public ReimbursementRequestPrepaymentLines(IReimbursementRequest parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ReimbursementRequestPrepaymentLine New()
        {
            var line = new ReimbursementRequestPrepaymentLine();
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
