using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款开票单据集合
    /// </summary>
    public class CollectionSources : BusinessObjectListBase<ICollection, CollectionSource>, ICollectionSources
    {
        /// <summary>
        /// 收款开票单据集合构造函数
        /// </summary>
        public CollectionSources(ICollection parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override CollectionSource New()
        {
            var line = new CollectionSource();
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
