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
                cusId = "0000212055",
                bankAccList = new string[] { "12010122000852557", "390111000920007036" },
                beginDate = "2020-05-08",
                endDate = "2020-05-08",
                pageSize = "100",
                currentPage = "1"
            });

            Assert.Fail();
        }

        [TestMethod()]
        public void queryAccDetailTest()
        {
            var result = Nb.queryAccDetail(new Nb.queryAccDetailRef
            {
                cusId = "0000070401",
                bankAccList = new string[] { "12010122000114789" },
                beginDate = "2019-11-01",
                endDate = "",
                pageSize = "100",
                currentPage = "1",
                queryType = "1",
                beginAmt = "0",
                endAmt = "1000000",
            });

            Assert.Fail();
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
            var result = Nb.singleTransfer(new Nb.singleTransferRef
            {
                custId = "0000070401",
                serialNo = DateTime.Now.ToString("YYYYMMdd") + GenerateRandomCode(8),
                corpCode = "1000",
                rcvAcc = "6223160014441539",
                payAcc = "77010122000031318",
                rcvBankName = "宁波银行股份有限公司",
                rcvBankNo = null,
                rcvName = "石佛寺",
                purpose = "test",
                remark = null,
                isSubscribe = null,
                difBank = "1",
                areaSign = "1",
                amt = "1000",
                wishPayTime = null,
                isTellRcv = null,
                rcvMobile = null,
                isForIndividual = null,
                subaAccountSerial = null

            });
            Assert.Fail();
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