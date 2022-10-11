using Microsoft.VisualStudio.TestTools.UnitTesting;
using SmartOffice.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic.Tests
{
    [TestClass()]
    public class AttendanceRecordManagerTests
    {
        [TestMethod()]
        public void ParserExcelData_YafitTest()
        {
            var path = @"C:\Users\Administrator\Desktop\考勤表.xlsx";
            int userId = 314;
            string month = "2022-09";
            var arf = new AttendanceRecordManager();
            arf.ParserExcelData_Yafit(path, userId, month, "202209", 5);
            Assert.Fail();
        }
    }
}