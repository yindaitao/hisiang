using Microsoft.VisualStudio.TestTools.UnitTesting;
using MagicBox.Bank;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.Bank.Tests
{
    [TestClass()]
    public class NbTests
    {
        [TestMethod()]
        public void queryAccountTest()
        {
            var result = Nb.queryAccount(new Nb.queryAccountRef
            {
                cusId = "0000156566",
                bankAccList = new string[] { "77010122000031318" },
                beginDate = "2020-01-01",
                endDate = "2020-05-01",
                pageSize = "100",
                currentPage = "1"
            });

            Assert.Fail();
        }
    }
}