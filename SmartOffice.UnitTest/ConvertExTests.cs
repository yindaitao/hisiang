using Microsoft.VisualStudio.TestTools.UnitTesting;
using MagicBox.InvoiceParserSerivces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.InvoiceParserSerivces.Tests
{
    [TestClass()]
    public class ConvertExTests
    {
        [TestMethod()]
        public void PDFToImageTest()
        {
            var pdfpath = @"C:\Users\Administrator\Desktop\inv\invoice.pdf";
            var imagePath = @"C:\Users\Administrator\Desktop\inv";
            ConvertEx.PDFToImage(pdfpath, imagePath);
            Assert.Fail();
        }
    }
}