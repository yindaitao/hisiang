using Microsoft.VisualStudio.TestTools.UnitTesting;
using SmartOffice.WindowsServices.Alert;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.WindowsServices.Alert.Tests
{
    [TestClass()]
    public class AlertHandlingTests
    {
        [TestMethod()]
        public void RunTest()
        {
            var ah = new AlertHandling();
            ah.Run();
            Assert.Fail();
        }
    }
}