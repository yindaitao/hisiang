using Microsoft.VisualStudio.TestTools.UnitTesting;
using SmartOffice.WindowsServices.U8;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.WindowsServices.U8.Tests
{
    [TestClass()]
    public class VoucherTests
    {
        [TestMethod()]
        public void RunTest()
        {
            Voucher voucher = new Voucher();
            voucher.Run();
            Assert.Fail();
        }

        [TestMethod()]
        public void PushJE2U8Test()
        {
            Voucher voucher = new Voucher();
            voucher.PushJE2U8(688);
            Assert.Fail();
        }
    }
}