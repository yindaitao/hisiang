using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 费用报销申请明细集合
    /// </summary>
    public class ReimbursementRequestLines : BusinessObjectListBase<IReimbursementRequest, ReimbursementRequestLine>, IReimbursementRequestLines
    {
        /// <summary>
        /// 费用报销申请明细集合构造函数
        /// </summary>
        public ReimbursementRequestLines(IReimbursementRequest parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ReimbursementRequestLine New()
        {
            var line = new ReimbursementRequestLine();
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
