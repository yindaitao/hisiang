using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.InvoiceParserSerivces
{
    public class TaxiInvoice
    {
        public string TotalFare { get; set; }
        public string TaxiNum { get; set; }
        public string InvoiceCode { get; set; }
        public string Time { get; set; }
        public string FuelOilSurcharge { get; set; }
        public string Date { get; set; }
        public string Fare { get; set; }
        public string InvoiceNum { get; set; }
        public string CallServiceSurcharge { get; set; }
        public string Mileage { get; set; }
        public string TimeUp { get; set; }
        public string TimeDown { get; set; }
        public string Invoice_Type { get; set; }
    }
}

