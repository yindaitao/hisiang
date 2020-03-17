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
            var jsonString = BaiduInvoiceService.ImageParser(filePath);
            return jsonString;
        }

        public static string ImageForBase64String(string base64)
        {
            var jsonString = BaiduInvoiceService.ImageParserForBase64String(base64);
            return jsonString;
        }
    }
}
