using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销分摊指定明细集合
    /// </summary>
    public class ReimbursementRequestDividingLines : BusinessObjectListBase<IReimbursementRequest, ReimbursementRequestDividingLine>, IReimbursementRequestDividingLines
    {
        /// <summary>
        /// 普通报销分摊指定明细集合构造函数
        /// </summary>
        public ReimbursementRequestDividingLines(IReimbursementRequest parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ReimbursementRequestDividingLine New()
        {
            var line = new ReimbursementRequestDividingLine();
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
