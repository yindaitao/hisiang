using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲收款单集合
    /// </summary>
    public class ReimbursementCollectionLines : BusinessObjectListBase<IReimbursement, ReimbursementCollectionLine>, IReimbursementCollectionLines
    {
        /// <summary>
        /// 普通报销冲收款单集合构造函数
        /// </summary>
        public ReimbursementCollectionLines(IReimbursement parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ReimbursementCollectionLine New()
        {
            var line = new ReimbursementCollectionLine();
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
