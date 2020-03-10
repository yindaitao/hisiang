using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.InvoiceParserSerivces
{
    public class InvoiceDetail
    {
        public string Item { get; set; }
        public string Standend { get; set; }
        public string Unit { get; set; }
        public string Qty { get; set; }
        public string Price { get; set; }
        public string Amount { get; set; }
        public string VatRate { get; set; }
        public string Vat { get; set; }

    }
}
