using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 文件管理明细集合
    /// </summary>
    public class ReimbursementAttLines : BusinessObjectListBase<IReimbursement, ReimbursementAttLine>, IReimbursementAttLines
    {
        /// <summary>
        /// 文件管理明细集合构造函数
        /// </summary>
        public ReimbursementAttLines(IReimbursement parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ReimbursementAttLine New()
        {
            var line = new ReimbursementAttLine();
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
