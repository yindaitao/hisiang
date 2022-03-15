using Microsoft.VisualStudio.TestTools.UnitTesting;
using SmartOffice.WindowsServices.U8;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.WindowsServices.U8.VendorTests
{
    [TestClass()]
    public class VendorVendorTests
    {
        [TestMethod()]
        public void RunVendorTests()
        {
            Vendor v = new Vendor();
            v.Run();
            Assert.Fail();
        }
    }
}