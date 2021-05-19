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
8        private string custId = "9000222922";
        private string corpCode = string.Empty;
        [TestMethod()]
        public void queryAccountTest()
        {
            var result = Nb.queryAccount(new Nb.queryAccountRef
            {
                custId = custId,
                bankAccList = new string[] { "77010122000936758"},
                beginDate = "",
                endDate = "",
                pageSize = "10",
                currentPage = "1"
            });

            Assert.IsTrue(result.Data.retCode == "0000");
            corpCode = result.Data.list.FirstOrDefault().corpCode;
        }

        [TestMethod()]
        public void queryAccDetailTest()
        {
            var result = Nb.queryAccDetail(new Nb.queryAccDetailRef
            {
                custId = custId,
                bankAccList = new string[] { "77010122000031318" },
                beginDate = "",
                endDate = "",
                pageSize = "100",
                currentPage = "1",
                queryType = "0",
                beginAmt = "",
                endAmt = "",
            });

            Assert.Fail();
        }

        [TestMethod()]
        public void asd()
        {
            Nb.asd();
        }

        /// <summary>
        ///生成制定位数的随机码（数字）
        /// </summary>
        /// <param name="length"></param>
        /// <returns></returns>
        private static string GenerateRandomCode(int length)
        {
            var result = new StringBuilder();
            for (var i = 0; i < length; i++)
            {
                var r = new Random(Guid.NewGuid().GetHashCode());
                result.Append(r.Next(0, 10));
            }
            return result.ToString();
        }

        [TestMethod()]
        public void singleTransferTest()
        {
            var serialNo = DateTime.Now.ToString("yyyyMMdd") + GenerateRandomCode(8);
            var result = Nb.singleTransfer(new Nb.singleTransferRef
            {
                custId = custId,
                serialNo = serialNo,
                corpCode = corpCode,// "1000",
                payAcc = "77010122000031318",
                rcvAcc = "75200122000010790",
                rcvBankName = "宁波银行股份有限公司昆山高新技术开发区支行",
                rcvBankNo = null,
                rcvName = "794590849",
                purpose = "test",
                remark = null,
                isSubscribe = null,
                difBank = "1",
                areaSign = "1",
                amt = 1000,
                wishPayTime = null,
                isTellRcv = null,
                rcvMobile = null,
                isForIndividual = "0",//对公对私标识,1公;0私；
                subaAccountSerial = null

            });
            Assert.IsTrue(result.Data.retCode == "0000");
            //var result2 = querySingleTransferResultTest2(serialNo);
            //Assert.IsTrue(result2 == "0000");
        }
        private string querySingleTransferResultTest2(string value)
        {
            var result = Nb.querySingleTransferResult(new Nb.querySingleTransferResultRef
            {
                custId = custId,
                serialNo = value
            });

            return result.Data.retCode;
        }

        [TestMethod()]
        public void querySingleTransferResultTest()
        {
            string value = "2021041667653038";
            var result = querySingleTransferResultTest2(value);
            Assert.IsTrue(result == "0000");
        }

        [TestMethod()]
        public void batchTransferTest()
        {
            var result = Nb.batchTransfer(new Nb.batchTransferRef
            {

                custId = "0000070401",
                batchSerialNo = DateTime.Now.ToString("YYYYMMdd") + GenerateRandomCode(8),
                businessCode = Nb.emBusinessCode.nis_smart_expense,
                totalAmt = 100000,
                totalNumber = 10,
                showFlag = null,
                transferDtls = new List<Nb.batchTransferData> {
                    new Nb.batchTransferData {
                        dtlSerialNo =  DateTime.Now.ToString("YYYYMMdd") + GenerateRandomCode(8),
                        payAcc="12010122000114789",
                        rcvAcc="6214180000000101280",
                        corpCode="10021000",
                        rcvBank="宁波银行股份有限公司总行营业部",
                        rcvBankCode="",
                        rcvName="330226198412200795",
                        isTellRcv="0",
                        rcvMobile="13633562020",
                        amt=1,
                        difBank="1",
                        areaSign="0",
                        purpose="测试用途",
                        remark="备注",
                        isForIndividual="1",
                        showFlag="1"
                    } ,
                    new Nb.batchTransferData{
                        dtlSerialNo =  DateTime.Now.ToString("YYYYMMdd") + GenerateRandomCode(8),
                        payAcc="12010122000114789",
                        rcvAcc="6214180000000101280",
                        corpCode="10021000",
                        rcvBank="宁波银行股份有限公司总行营业部",
                        rcvBankCode="",
                        rcvName="330226198412200795",
                        isTellRcv="0",
                        rcvMobile="13633562020",
                        amt=1,
                        difBank="1",
                        areaSign="0",
                        purpose="用途可查看对私",
                        remark="备注",
                        isForIndividual="1",
                        showFlag="1"
                }
                },

            }); ;
            Assert.Fail();
        }
    }
}