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
            string path = System.AppDomain.CurrentDomain.BaseDirectory;// System.IO.Path.GetFullPath("../..");//获取项目根目录
            string configName = "/config.ini";
            string privateKey = "MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCObgsyOe/6mcUdFhrYxMMFMNZqK3Y4YWgAidtksVWdgIAMmTObPuYaYh+5XENrFZ2+C5mFAVZsI51QUJKhWVBdjG6xrV9/S+0eh7TzXoC0Ijq5YAmfVLDxRbbFjEXu90f4ze3Rc8DZyyWdS9Q2fU1H7Uh9tvh35WYQ7hfcFT7vbrDd3gq0AeKuoUzHiWp2RvY6pzV3PwhYez++6jrizDm5ZZy1Moq9zVverB7jdBN3KUVlOyJ1Y78B2OMjWtTUp6NivhQi+Vwhue2wEWxPSWdbI9MDyBw6+iEGuv9QRWzHPX9bKfjuFtAO7Ol9aEPDS6HCTcZMu2OS8513NGiyR00pAgMBAAECggEAIVcXHdm8GDBYmNdsz2M3t4ZYGqAz2zzJ6J5ckfSE8wp6bviJwQR3PqPLg0taqL11oF/8vsqyXTv0/jDuMgDDNDLEUqkf2p9+URA5RmLPw9rjXjNh7T8Y8FF+WD3evPJ7kX069zWeZh0MoAZ5FYw9Q+ICfxMOlJpJSxtA0I7UnZ01I/ZpaZouPUP7eTtpo8HMFpBGsA96JF/or7f5rqxUEN5PZXAlin56h8c9xP10WfxBfdU2uJKrfg8iuIjJqR97xKBEDmpIvhhZFhiU1wSSsm1XrmiIMqnn4dbHpP012VtpOSjGY/o19E+8FzT9yjgBCd4/+3DSaelBSBRxaUcnRQKBgQDHglzRTAEBTHpc4jtX11pb7WJZ2yh3RCa0q0IjbYibInohERCn4uPAriEVrsskMEae+tF8Rxc8M+QHuSYjC4nkXgl86Am+VGzDCDez698crhokgwGEHNNmf295h2waFQxHkmwDCYrxyckbcZx5VJ8QgGV3/yVFOWWkNayrJUDLzwKBgQC2wjj+zNoEr7G/GTRTjFxTrNTD12RgUlKfiqjRtgK+W9+2yQCUIWH4quo6WJE3YBs+1gi4UtIkTw5CQ6ZQqr4uBUFrlN/6T2CjP1fpJ8STJh7KDtTNOu9mrdTmsQ4kHMDJK9CKf1PqtcjNYSq92LmyLwM5mWqzWvH19oZ/VBy9hwKBgFBJ0BySX50sL9oNWSBilASGpZvPrJtCm+j9OqKTQ/RajZedDHzjvBAgg0P8kdfAbcsw2PkQivM5Vr0c75IO5LE4fsz7fGBSDWr3daM8ew9JqU+kQQnvp8uJ4UyhCQn+CnELJdibEIV5VStsLzJMsa6sXSlLTq5rCNJqn1BIr6jVAoGBAKYwSXnSODLovX5j4gRTb6WbVULdO+anFYEEqu1AUJBfpThm4YLSNG/Wo/X4kdzEJSJnqThL/9GKnhG9yKA0E4pvtwSoNWA+DEeGk19ujT+t+3OMNxCFFivNyPsaaByIlPqaQCGhFWMqePXh9Ob8DCiuvYUEMFX2Tm53BekFSLlDAoGAOPBm6Gc/IXFdYGKayBXZFwX4SHaYGDBlr6/Dyd7S9gkH0uiIQEihXxkELVHL2fd95vizkRXm2euevFpgOjYKfn3fiuoYRI9q6EFGJxc7vs2GkYlLKJrkiWOVBUrINHDQC/G1UkF/NfBdQUfZ6OAk1yUpma6l2zToLDvzwSrwUfc="; //沙箱
            var flag = NbcbSDK.init(path, configName, privateKey);
            Console.Write(flag);
        }

        #region 账户信息查询接口

        /// <summary>
        /// 查询参数
        /// </summary>
        public class queryAccountRef
        {
            public string custId { get; set; }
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

        #region 获取下载地址通用接口
        public enum emTradeType
        {
            /// <summary>
            /// 回单
            /// </summary>
            RECEIPT,
            /// <summary>
            /// 明细
            /// </summary>
            DETAIL,
            /// <summary>
            /// 联行号
            /// </summary>
            BANKNO,
            /// <summary>
            /// 对账单
            /// </summary>
            BILLSTATEMENT
        }

        public class getGeneralDownloadUrlRef
        {
            public string custId { set; get; }
            public string downloadNo { set; get; }

            public emTradeType tradeType { set; get; }
        }
        public class getCeneralDownloadUrlResult : QueryResult_Data
        {
            public string downloadUrl { set; get; }
            public string TransState { set; get; }
            public string transMsg { set; get; }

        }
        /// <summary>
        /// 获取下载地址通用接口
        /// </summary>
        /// <returns></returns>
        public static QueryResult<getCeneralDownloadUrlResult> getGeneralDownloadUrl(getGeneralDownloadUrlRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj, new Newtonsoft.Json.Converters.StringEnumConverter());
            var result = NbcbSDK.send("", "downLoad", "getGeneralDownloadUrl", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<getCeneralDownloadUrlResult>>(result);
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

            /// <summary>
            /// 是否同行转账
            /// </summary>
            public string difBank { get; set; }

            /// <summary>
            /// 同城异地标识(付款账户是宁波银行的不无要求，其他行的手续费会不一样。)
            /// </summary>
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
            var result = NbcbSDK.send("", "singleTransfer", "singleTransfer", json);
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
            var result = NbcbSDK.send("", "batchTransfer", "batchTransfer ", json);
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
            var result = NbcbSDK.send("", "singleTransfer", "querySingleTransferResult", json);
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
            var result = NbcbSDK.send("", "batchTransfer", "queryBatchTransferResult", json);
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
