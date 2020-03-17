using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.InvoiceParserSerivces
{
    public class QuotaInvoice
    {
        public string invoice_code { get; set; }
        public string invoice_rate { get; set; }
        public string invoice_number { get; set; }
        public string avg_score { get; set; }

        public string Amount { get; set; }
        public string AmountCn { get; set; }

        public string Invoice_Type { get; set; }
    }
}

