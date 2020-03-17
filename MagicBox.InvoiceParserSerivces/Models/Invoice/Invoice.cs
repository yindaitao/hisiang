using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.InvoiceParserSerivces
{
    public class Invoice
    {

        public string InvoiceCode { get; set; }
        public string InvoiceNo { get; set; }
        public string InvoiceDate { get; set; }
        public string CheckCode { get; set; }
        public string Amount { get; set; }
        public string AmountZH { get; set; }
        public string AmountVat { get; set; }
        public string Vat { get; set; }
        public string VendorName { get; set; }
        public string VendorTaxNo { get; set; }
        public string VendorAdd { get; set; }
        public string VendorBank { get; set; }
        public string SaleName { get; set; }
        public string SaleTaxNo { get; set; }
        public string SaleAdd { get; set; }
        public string SaleBank { get; set; }
        public string PeperNo { get; set; }
        public string InvoiceType { get; set; }
        public IList<InvoiceDetail> InvoiceDetail { get; set; }
        public string Batch { get; set; }
        public string Year { get; set; }
        public string TaxHome { get; set; }
        public string InvoiceIndustry { get; set; }
        public string Denomination { get; set; }
        public string Area { get; set; }
        public string InvoiceCategory { get; set; }
        public string Invoice_Type { get; set; }
    }
}
