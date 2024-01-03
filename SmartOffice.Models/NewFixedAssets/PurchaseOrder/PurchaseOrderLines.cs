using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models.Models
{
    /// <summary>
    /// 采购申请行明细集合
    /// </summary>
    public class PurchaseOrderLines : BusinessObjectListBase<IPurchaseOrder, PurchaseOrderLine>, IPurchaseOrderLines
    {
        /// <summary>
        /// 采购申请行明细集合构造函数
        /// </summary>
        public PurchaseOrderLines(IPurchaseOrder parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override PurchaseOrderLine New()
        {
            var line = new PurchaseOrderLine();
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
