using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款开票行 - 来源单据集合
    /// </summary>
    public class ReceiptInvoiceSources : BusinessObjectListBase<IReceiptInvoice, ReceiptInvoiceSource>, IReceiptInvoiceSources
    {
        /// <summary>
        /// 收款开票行 - 来源单据集合构造函数
        /// </summary>
        public ReceiptInvoiceSources(IReceiptInvoice parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ReceiptInvoiceSource New()
        {
            var line = new ReceiptInvoiceSource();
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
