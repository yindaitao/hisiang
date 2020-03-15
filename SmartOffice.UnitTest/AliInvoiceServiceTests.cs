using Microsoft.VisualStudio.TestTools.UnitTesting;
using MagicBox.InvoiceParserSerivces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.IO;

namespace MagicBox.InvoiceParserSerivces.Tests
{
    [TestClass()]
    public class AliInvoiceServiceTests
    {
        [TestMethod()]
        public void ImageParserTest()
        {
            Assert.Fail();
        }

        [TestMethod()]
        public void JSONParserTest()
        {
            var jsonstring = "";
            using (var fs = new FileStream(AppDomain.CurrentDomain.BaseDirectory + "\\temp.json", FileMode.Open))
            {
                using (var sr = new StreamReader(fs))
                {
                      jsonstring = sr.ReadToEnd();
                }
             }

            AliInvoiceService.JSONParser(jsonstring);
            Assert.Fail();
        }
    }
}