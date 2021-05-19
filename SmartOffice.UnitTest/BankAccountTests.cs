using MagicBox.Common.WebApi;
using MagicBox.Core;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using SmartOffice.Models;
using SmartOffice.WindowsServices.U8;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.WindowsServices.U8.Tests
{
    [TestClass()]
    public class BankAccountTests
    {
        [TestMethod()]
        public void RunTest()
        {
            var bat = new BankAccount();
            //bat.Run();
            Assert.Fail();
        }


        [TestMethod()]
        public void RunTest2()
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = 4;

            var parser = new BusinessObjectParser();
            var resultSearchba = parser.Search<IBankAccount>(cri);
            if (resultSearchba.ResultFlag == false) throw new Exception(resultSearchba.ResultMessage);
            var ba = resultSearchba.BusinessObjects.FirstOrDefault();
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(ba);
            var ediurl = "http://203.100.82.47:56871";
            var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(ediurl + "/api/BankAccount/CreateBankAccount", json, "application/json", true);
            Console.WriteLine(resultJson);
            var res = Newtonsoft.Json.JsonConvert.DeserializeObject<WebApiResponse>(resultJson);

        }
    }
}