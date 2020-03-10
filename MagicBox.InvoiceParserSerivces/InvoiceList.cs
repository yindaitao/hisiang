using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.InvoiceParserSerivces
{
    public class InvoiceList
    {
        public int index { get; set; }
        public IList<Invoice> Invoices { get; set; }
    }
}
