using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.InvoiceParserSerivces
{
    public class Train
    {
        public string StartPlace { get; set; }
        public string EndPlace { get; set; }
        public string TrainNumber { get; set; }
        public string StartPlaceCn { get; set; }
        public string EndPlaceCn { get; set; }
        public string StartTime { get; set; }
        public string SeatNo { get; set; }
        public string Amount { get; set; }
        public string SeatType { get; set; }
        public string Person { get; set; }
        public string TicketNo { get; set; }
        public string Date { get; set; }
        public string Invoice_Type { get; set; }
    }
}
