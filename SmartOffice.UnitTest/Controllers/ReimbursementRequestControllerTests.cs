using Microsoft.VisualStudio.TestTools.UnitTesting;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.Controllers.Tests
{
    [TestClass()]
    public class ReimbursementRequestControllerTests
    {

        [TestMethod()]
        public void AddTest()
        {
            var entity = new ReimbursementRequest();
            entity.DocDate = DateTime.Now;
            entity.CreatorId = 1;
            entity.CreateDate = DateTime.Now;
            var line = entity.ReimbursementRequestLines.New();
            line.DocDate = DateTime.Now;
            line.LineNum = 1;
            line.ReimbursementTypeCode = "550";
            line.Amount = 100;
            line.Remarks = "北京到上海";
            line.Imgs = "sssss";

            entity.Amount = entity.ReimbursementRequestLines.Sum(key => key.Amount);

            var manager = new ReimbursementRequestManager();
            var result = manager.Save(entity, 1);


            Assert.IsTrue(result.RecordCount == 1);

        }



    }
}