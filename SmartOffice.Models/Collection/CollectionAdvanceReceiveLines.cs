using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款冲预收单据集合
    /// </summary>
    public class CollectionAdvanceReceiveLines : BusinessObjectListBase<ICollection, CollectionAdvanceReceiveLine>, ICollectionAdvanceReceiveLines
    {
        /// <summary>
        /// 收款冲预收单据集合构造函数
        /// </summary>
        public CollectionAdvanceReceiveLines(ICollection parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override CollectionAdvanceReceiveLine New()
        {
            var line = new CollectionAdvanceReceiveLine();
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
