using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.InvoiceParserSerivces
{
    public static class InvoiceParser
    {
        public static string Image(string filePath)
        {
            var jsonString = string.Empty;
            jsonString = BaiduInvoiceService.ImageParser(filePath);

            jsonString = AliInvoiceService.ImageParser(filePath);

            return null;
        }
    }
}
