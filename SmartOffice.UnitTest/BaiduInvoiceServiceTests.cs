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
    public class BaiduInvoiceServiceTests
    {
        [TestMethod()]
        public void JSONParserTest()
        {
            //var jsonstring = "";
            //using (var fs = new FileStream(AppDomain.CurrentDomain.BaseDirectory + "\\temp.json", FileMode.Open))
            //{
            //    using (var sr = new StreamReader(fs))
            //    {
            //        jsonstring = sr.ReadToEnd();
            //    }
            //}

            //BaiduInvoiceService.JSONParser(jsonstring);
            Assert.Fail();
        }

        [TestMethod()]
        public void ImageParserTest()
        {
            //BaiduInvoiceService.ImageParser("ImagesBox/2020-03/FC2467FBE7824542A2354480CB907FB3-20200313140530568.jpg");
             BaiduInvoiceService.ImageParser("ImagesBox/2020-03/invice.jpg");
            Assert.Fail();
        }
    }
}