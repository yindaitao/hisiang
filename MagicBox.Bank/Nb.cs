using Nbcb.Cobp.SDK;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.Bank
{
    /// <summary>
    /// 宁波银行
    /// </summary>
    public class Nb
    {
        private static void init()
        {
            string path = System.IO.Path.GetFullPath("../..");//获取项目根目录
            string configName = "/config.ini";
            string privateKey = "MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCiPizjrxztp1ZzJYlkeercm2JG6e9jkuW7+o/8G/n9GCqqrTCTqnMSp92aVRFIyASMyT3UsAxMDA0lTT3jkWk7Bo7zuimXIDGRsyVeyMUzbtInn2NLCPufyOLqSHkDDfy+Y46ND1X2TjJ1xmxDSc6HeDHHfMhcU/UemcliMYMAJXQVXptJ4eYH7i5Gr40xYfXRN9ujWT35IRyB8rveRmsZlKAccnkrQoz3gBOpLC0UVRoPGoSVb8q1vA8ORamFh5+3oNuxC3ax3lvX7DzN2G5pg7TLgGTfj1Zd4+XxrMpzJpInun/zG1D5ko+3/cU8651Tz3nUTgcTVY2mtmu3EFSpAgMBAAECggEAehnk2q2tTcYEL8BuOCnw8XoXalsgiIXDU8dsmUXMzAdmBPE2f8tlswKWqlGfInE1y2agm/KqLolbU1lgXGXRFlUHPLI8Hrph089JLp5WmzCqBJvVtGDcThJ3g+5q9DuQnRB79fk2rpmHLE/apoFjZ1yzyfhFKgcdkJwYjUfJ2U8g0puF3WDiacOEvB7+a/vybyBBqyZp00dQaPo8Fg/LdUjM9gCi9ExI3hwg3RdQ0KYTfWigIJ+EcLdidH3zzmmmGkxOvZ9kwsVbn2c225TnUnEYV9GJFVzTLwCVmHaQcQ2US25/7e9CWhuPNJhjBsPEQnmfI5G5ccsKbHbm37h+qQKBgQDqnSlvwHu2rxbz0s/+Gn1lPuJS10RgyrqV98WYiud7U3VK1XhlxLQxnBflHu3vJ/uvLItwqjUEYMSbUDzifzKBIp2k6tVkZn7knAo8VJc1I3aqqe03tM+Kn7bvwpFjPv5AokdoAifo/7VIte4IoGsi5j8EZijixaouC7KgvX7CSwKBgQCxCDKNObPAR6aKOwzmOHEI+PcTX4I4Y2NsXksiBCKV2aMK/6xpjlwg8UTUivgG4nZRHLtqnM4FNPwA0UnaV2i53kHQoL8QfMDrFvQ/9/lXtqN2kFlB6dlhsaMKLANDXw+i6V7lV9a4/aS3VmWbwA/vYFxOyXB9kfDxt6NZQBlMWwKBgQDOoyGt1cCgxFHY6qJa0gYDuIEqKYOGJMh18cbNdfovuvAhuybRq5Bx6WN6X+V8sKCSRw+BachMVNaVXPRjIVjgOBbU/Ch6x3OX8n9pZ6/OE7Ae3I+cctog5E8BmULoQME7ODLgPpXcN+v5YJOIcZIrKNP0Ee6M3T/oUlFAFeahRQKBgBNc0iqgJQjizVRRIRgNFE/m6x8zUwrX1AgGSDFwQlghdbO+Qx1IdMslmGGm0XnvSwGUIuuGOwJWyTlNqsY2yT2LEae/7SXgfzk3SX+1n4/4aeiN4TVUXnJQ+4QhTDoSK6Ol4rsy4ElbdKiYyoQ+fX+xCmeToLobPD8z1qnsWNgBAoGAZyLM8HAlWlbDQuSpLZdAqrKy0wY0eA2nXJBz53ygf/PaMvbMhgAv8T4l7e+xOWw7ShuIWWK2dwu2stdujdA36xWkKGrPGSh6dqKe5HUGYoOUviy0XaQF6sPLc3wanr6B+rFX3XrdlqnKVyU40tBsQQCgnTqqwueGOtw/uvX9eJs="; //沙箱
            NbcbSDK.init(path, configName, privateKey);
        }

        #region 账户信息查询接口

        /// <summary>
        /// 查询参数
        /// </summary>
        public class queryAccountRef
        {
            public string cusId { get; set; }
            public string[] bankAccList { get; set; }
            public string beginDate { get; set; }
            public string endDate { get; set; }
            public string pageSize { get; set; }
            public string currentPage { get; set; }
        }

        public class queryAccountData
        {
            public string lastTime { get; set; }
            public string accName { get; set; }
            public string property { get; set; }
            public string bankName { get; set; }
            public string curCode { get; set; }
            public string bal { get; set; }
            public string bankAcc { get; set; }
            public string accStatus { get; set; }
            public string availBal { get; set; }
            public string bankType { get; set; }
            public string accNature { get; set; }
            public string isOffine { get; set; }
            public string accPurpose { get; set; }
            public string registerDate { get; set; }
            public string cancellDate { get; set; }
            public string corpCode { get; set; }
            public string corpName { get; set; }

        }

        public class AccResult : QueryResult_Data
        {
            public string totalSize { get; set; }
            public string downloadNo { get; set; }
            public string totalPage { get; set; }
            public string pageSize { get; set; }
            public string currentPage { get; set; }
        }
        public class queryAccResult : AccResult
        {
            public List<queryAccountData> list { get; set; }
        }
        public class queryAccountResult : queryAccResult
        {
        }

        /// <summary>
        /// 账户信息查询接口
        /// 上送客户号等字段，返回账户余额等信息
        /// </summary>
        /// <returns></returns>
        public static QueryResult<queryAccountResult> queryAccount(queryAccountRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "accInfo", "queryAccount", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<queryAccountResult>>(result);
        }
        #endregion

        #region 交易明细查询接口

        public class queryAccDetailRef : queryAccountRef
        {
            public string beginAmt { get; set; }
            public string endAmt { get; set; }
            public string queryType { get; set; }
        }

        public class ResultData
        {
            public string cdSignName { get; set; }
            public string transTime { get; set; }
            public string cdSign { get; set; }
            public string accName { get; set; }
            public string amt { get; set; }
            public string bankName { get; set; }
            public string bal { get; set; }
            public string bankAcc { get; set; }
            public string oppAccBank { get; set; }
            public string oppAccNo { get; set; }
            public string serialNo { get; set; }
            public string voucherNo { get; set; }
            public string abs { get; set; }
            public string oppAccName { get; set; }
            public string uses { get; set; }
            public string curCode { get; set; }
            public string bankType { get; set; }
            public string oppBankType { get; set; }
            public string isForIndividual { get; set; }
            public string serialId { get; set; }
            public string bankSerialId { get; set; }

        }

        public class AccDetailResult : AccResult
        {
            public List<ResultData> list { get; set; }
        }

        public class queryAccDetailResult : QueryResult_Data
        {

        }

        /// <summary>
        /// 交易明细查询接口
        /// </summary>
        /// <returns></returns>
        public static QueryResult<queryAccDetailResult> queryAccDetail(queryAccDetailRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "accInfo", "queryAccDetail", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<queryAccDetailResult>>(result);
        }
        #endregion

        #region 回单查询
        /// <summary>
        /// 查询参数
        /// </summary>
        public class queryReceiptRef
        {
            public string custId { set; get; } //客户号 String(10）			custId:必须为财资系统十位集团客户号
            public string queryFlag { set; get; }//查询标识 String(1)   只能为：0，1，2，3	Y	0：erp批次编号查询 1：:单账户查询 2：多账户查询 3: erp单笔付款编号查询或批次明细编号查询
            public string serialNo { set; get; }//交易流水号 String(30)  queryFlag为0或3时必输 queryFlag为0或3时必输
            public string accountSet { set; get; }//账号集合    Set<String(25)>	queryFlag为0或3时，可不输
            public string beginDate { set; get; }//查询起始日期 String(10)  queryFlag为1，2时，必输 格式：yyyy-MM-dd
            public string endDate { set; get; }//查询截止日期 String(10)  queryFlag为1，2时，必输 格式：yyyy-MM-dd
        }

        public class queryReceiptResult : QueryResult_Data
        {
            public string downloadNo { set; get; }
            public string custId { set; get; }
        }

        /// <summary>
        /// 回单查询
        /// </summary>
        /// <returns></returns>
        public static QueryResult<queryReceiptResult> queryReceipt(queryReceiptRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "accInfo", "queryReceipt", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<queryReceiptResult>>(result);
        }
        #endregion

        #region  单笔转账

        public class singleTransferRef
        {

            public string serialNo { get; set; }
            public string corpCode { get; set; }
            public string rcvAcc { get; set; }
            public string payAcc { get; set; }
            public string rcvBankName { get; set; }
            public string rcvBankNo { get; set; }
            public string rcvName { get; set; }
            public string purpose { get; set; }
            public string remark { get; set; }
            public string isSubscribe { get; set; }
            public string rcvMobile { get; set; }
            public string difBank { get; set; }
            public string areaSign { get; set; }
            public decimal amt { get; set; }
            public string isTellRcv { get; set; }
            public string isForIndividual { get; set; }
            public string custId { get; set; }
            public string appKey { get; set; }
            public string wishPayTime { get; set; }
            public string subaAccountSerial { get; set; }
        }

        /// <summary>
        /// 单笔转账
        /// </summary>
        /// <returns></returns>
        public static QueryResult<QueryResult_Data> singleTransfer(singleTransferRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "singleTransfer ", "singleTransfer", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<QueryResult_Data>>(result);
        }
        #endregion

        #region 批量转账接口

        public class batchTransferData
        {
            public string dtlSerialNo { set; get; }
            public string payAcc { set; get; }
            public string rcvAcc { set; get; }
            public string corpCode { set; get; }
            public string rcvBank { set; get; }
            public string rcvBankCode { set; get; }
            public string rcvName { set; get; }
            public string isTellRcv { set; get; }
            public string rcvMobile { set; get; }
            public decimal amt { set; get; }
            public string difBank { set; get; }
            public string areaSign { set; get; }
            public string purpose { set; get; }
            public string remark { set; get; }
            public string isForIndividual { set; get; }
            public string showFlag { set; get; }

        }

        public enum emBusinessCode
        {
            /// <summary>
            /// 代发工资
            /// </summary>
            nis_smart_wage,
            /// <summary>
            /// 批量转账
            /// </summary>
            nis_batch_transfer,
            /// <summary>
            /// 费用报销
            /// </summary>
            nis_smart_expense

        }
        public class batchTransferRef
        {
            public string batchSerialNo { set; get; }
            public emBusinessCode businessCode { set; get; }
            public string custId { set; get; }
            public int totalNumber { set; get; }
            public string showFlag { set; get; }
            public decimal totalAmt { set; get; }
            public List<batchTransferData> transferDtls { get; set; }
        }

        public class batchTransferResultData
        {
            public string serialNo { set; get; }
            public string errorCode { set; get; }
            public string errorMsg { set; get; }

        }

        public class batchTransferResult : QueryResult_Data
        {
            public List<batchTransferResultData> failures { get; set; }
        }
        /// <summary>
        /// 批量转账接口
        /// </summary>
        /// <returns></returns>
        public static QueryResult<batchTransferResult> batchTransfer(batchTransferRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "batchTransfer ", "batchTransfer ", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<batchTransferResult>>(result);
        }
        #endregion

        #region 单笔查证接口
        public class querySingleTransferResultRef
        {
            public string custId { set; get; }
            public string serialNo { set; get; }
        }
        public class querySingleTransferResultInfo
        {
            public string status { set; get; }
            public string voucherNo { set; get; }
            public string serialNo { set; get; }
            public string errDesc { set; get; }
            public string amt { set; get; }


        }

        public class querySingleTransferResultResult : QueryResult_Data
        {
            public querySingleTransferResultInfo transferDtl { get; set; }
        }
        /// <summary>
        /// 单笔查证接口
        /// </summary>
        /// <returns></returns>
        public static QueryResult<querySingleTransferResultResult> querySingleTransferResult(querySingleTransferResultRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "singleTransfer ", "querySingleTransferResult", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<querySingleTransferResultResult>>(result);
        }
        #endregion

        #region 批量查证接口

        public class queryBatchTransferResultRef
        {

            public string custId { set; get; }
            public string batchSerialNo { set; get; }
            public string[] serialNos { set; get; }

        }

        public class queryBatchTransferResultResult : QueryResult_Data
        {
            public string processAmt { set; get; }
            public string successAmt { set; get; }
            public string failAmt { set; get; }
            public string failNum { set; get; }
            public string successNum { set; get; }
            public List<querySingleTransferResultInfo> transferDtls { get; set; }

        }

        /// <summary>
        /// 批量查证接口
        /// </summary>
        /// <returns></returns>
        public static QueryResult<queryBatchTransferResultResult> queryBatchTransferResult(queryBatchTransferResultRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "batchTransfer ", "queryBatchTransferResult", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<queryBatchTransferResultResult>>(result);
        }
        #endregion

        #region 明细对账数据查询
        public class custAccountDayTransListRef
        {
            public string custId { set; get; }
            public string bankAcc { set; get; }
            public string bifCode { set; get; }
            public string yearMonth { set; get; }
            public string noteState { set; get; }
            public string note { set; get; }

        }
        public class custAccountDayTransRow
        {
            public string AccountHisDayTrans { set; get; }
            public string serialId { set; get; }
            public string corpCode { set; get; }
            public string bankAcc { set; get; }
            public string bankName { set; get; }
            public string curName { set; get; }
            public string amt { set; get; }
            public string bal { set; get; }
            public string cdSign { set; get; }
            public string transTimeStr { set; get; }
            public string oppAccName { set; get; }
            public string oppAccBank { set; get; }
            public string oppAccNo { set; get; }

        }
        public class custAccountDayTransListResult : QueryResult_Data
        {
            public int total { get; set; }
            public List<custAccountDayTransRow> rows { get; set; }
        }
        /// <summary>
        /// 明细对账数据查询
        /// </summary>
        /// <returns></returns>
        public static QueryResult<custAccountDayTransListResult> custAccountDayTransList(custAccountDayTransListRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "custAccountDayTransList", "custAccountDayTransList", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<custAccountDayTransListResult>>(result);
        }
        #endregion

        #region 对账单流水号查询接口
        public class queryBillDownloadIdRef
        {
            public string custId { set; get; }
            public string billType { set; get; }
            public string accountIdList { set; get; }
            public string bifCode { set; get; }
            public string yearMonthList { set; get; }
            public string corpCodeList { set; get; }

        }

        public class queryBillDownloadIdResult : QueryResult_Data
        {
            public string rows { get; set; }
        }
        /// <summary>
        /// 对账单流水号查询接口
        /// </summary>
        /// <returns></returns>
        public static QueryResult<queryBillDownloadIdResult> queryBillDownloadId(queryBillDownloadIdRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "queryBillDownloadId", "queryBillDownloadId", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<queryBillDownloadIdResult>>(result);
        }
        #endregion
    }


    #region result
    public class QueryResult_Head
    {
        public string Txn_Rsp_Cd_Dsc { get; set; }
        public string Txn_Rsp_Inf { get; set; }
        public string Rqs_Jrnl_No { get; set; }
        public string Rsp_Dt { get; set; }
        public string Rsp_Tm { get; set; }

    }

    public class QueryResult_Data
    {
        public string retCode { get; set; }
        public string retMsg { get; set; }

    }

    public class QueryResult<T>
    {
        public QueryResult_Head Head { get; set; }
        public T Data { get; set; }

    }
    #endregion
}
