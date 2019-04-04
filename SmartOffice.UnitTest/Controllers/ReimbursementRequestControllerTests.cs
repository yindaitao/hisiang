using MagicBox.Core;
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
            entity.CreatorId = 20;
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
            var result = manager.Save(entity, 20);


            Assert.IsTrue(result.RecordCount == 1);

        }

        [TestMethod()]
        public void approve()
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "22";
            var resultSearch = parser.Search<IReimbursementRequest>(cri);
            var request = resultSearch.BusinessObjects.FirstOrDefault();
            request.Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;

            var manager = new ReimbursementRequestManager();
            var result = manager.Save(request as ReimbursementRequest, 20);

            Assert.IsTrue(result.RecordCount == 1);

        }

        [TestMethod()]
        public void update()
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "10";
            var resultSearch = parser.Search<IReimbursementRequest>(cri);
            var request = resultSearch.BusinessObjects.FirstOrDefault();
            request.Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
            request.Remarks = "ddddddd";

            var manager = new ReimbursementRequestManager();
            var result = manager.Update(request as ReimbursementRequest, 20);

            Assert.IsTrue(result.RecordCount == 1);

        }

    }
}