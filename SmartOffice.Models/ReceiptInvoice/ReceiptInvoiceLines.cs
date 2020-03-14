using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 发票明细集合
    /// </summary>
    public class ReceiptInvoiceLines : BusinessObjectListBase<IReceiptInvoice, ReceiptInvoiceLine>, IReceiptInvoiceLines
    {
        /// <summary>
        /// 发票明细集合构造函数
        /// </summary>
        public ReceiptInvoiceLines(IReceiptInvoice parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ReceiptInvoiceLine New()
        {
            var line = new ReceiptInvoiceLine();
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
