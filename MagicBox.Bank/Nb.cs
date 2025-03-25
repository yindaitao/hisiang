using MagicBox.Log;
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
            //string configName = "/Hisiang.ini";

            //海翔正式 privateKey
            //string privateKey = "MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCMtsH/ji1jlJLo/fMeF3qQwtqwdFuPpJSFc65qGJR3rO+B3LXGDwgUcytTz6hxEdERnNtQcsq+0wwVDELQ/2amTV8bWDqUb2zvSXBCvVm1RR5pVHib8tNra7dX5dYK48G3sFXyeFLJIcsapFsrVtzZfw2TQNk6fBKnZO/o08/pkmTZbYYuf8aNYLQf7mHVbJxMXu+xo35gN/qXi6bu5etAxW2iIeungtCYIxJC8Gd93kndApVqsqHjZUTMrjkuowqRIQihK475YoBEeCnQHNOtWS4lELFe/proUnvPUyExbfIqb8DCqfZK7xaSHMtZfDjcHUc2/WaEznQgsndrxiQRAgMBAAECggEBAIRNwhI66EpdA9S2EcUVZlR+IYkPnpdss4jWwANZoR71Jyz/DJpwv7QapX5kHYhSrDTXOw5lIGRTo2SW5qwDt8xdqzLWvh2att42OqtFxfc+Sd3XYp+erVKvMPAgViRfCWFhFy6oG46pi4I9TsttHLITV/xAWP84cYGa0kgj/7UoX2kRoAd2y4e3CkJaOogC5pSxupvRjnY3VqDpLXiFAcSFuPNwGDnUj31EhAkeJqllv11hZqbmg/TkEem70+z+hQPiuSWb4iaoXNmxMMAEdrLWINUezqbuk5yO3jEvppi7iJizDXlq4xWfMCNW4CmbMLLTyRHFf3824DQ2g/XXaVECgYEAvfD/pOhuUKjzzKuHDrFcvgP7tEazumbPNMG/YjUwXOU2KTMToTdK1IHPtWm42vNqwroYeam5NfMtgATISRSa2EHoNX9FyTh9s1tyUNK2VPIZMxxeeCxIxHxx7BtkPmAxtEpRpEz7uTKZVMpFkGNrs0GVafU+sdQ35ADMPXSh2i8CgYEAvabmdJqs3AQWroyH6LGCH21LfOca/vxTmRT2s21n38eHXh7R4sRztEo5O9ri5d1GCpJVufBp7hwF0esN+vdoFy3N5n2w5SJhiXuI/JBdYIobbCOaKVqa32YRNRW0qFIIThO3yQTTj4BjKQ0GhvQF8XqsCsRaAx+rY0KFF/aplb8CgYBknXEOTgGBwL3EwWf9pH5YOYvv5zP1ndhNPgS/ZSWFT/XsxR203LFK+KiqlKJTeXYoSKQGbp2psnN7yQy/iaasv9zd2dmByebsR5i6r6PeQ5CNvo1cYzj4vGMsiyYC1Ln/ow60VgNSCzel7rAC2GeIwUkAo+TeFmi04qdONqY2CQKBgG/l5duu14cJMojSie4Vrfz087FCen8wSfLsl5LOXpd+lrRF4vi1iL87fAGA6JdPs1/Rb5tB6n5/Mj/lPF5zU4s5j18Lki/f1UTVCsJaO34Wfo+TggYcW3ysMELuB6W4oQXQRIPqwRjOW7OA5/UATfFou9GugJ2PNgRe30CAXRbpAoGALbNYY4VOQUpu/OO/Ma7aNHX0rYBuFCgl+7Fy0ittwyFs+1uFM5lfkJCt+DBLEhi61zo9T+IyF4kTNMr+MUiFKR9WOD/0YJ39br9MsszbzCoJGynMLhWElapus3dKboR1phLgFatu/qMjUpI/c+CsWs35f6wpvHN9LuhvT0ViFtg="; //沙箱
            //Logger.Writer("海翔财资系统：privateKey  私钥" + privateKey);
            //嘉恒翔正式  privateKey
            string privateKey = "MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCILRC82DD7Fixce4vZvZVbV7fuQZvA7GHJJTSKFyse6K3fLKKTthpD0YMYmCbPZ5vtJMCDGuGNSvwcj8aa27w1ERLO0znyxeDGTqfh3VbPnqlKFBczE/WtKlLcpiZ0HAvvy6RCFFG9YU4wQH4ghgC9dksyZCY0q6nBDscGrTU4lkEODzBYwBXCXGLW+H6PClIB3PuQ29bs7n2EzSUwCtuk1yy7bofSA0ej9zF6t858lUF9OFfKIBUO8xXXPAzFG1a54+euYjU7e7gaedZcXs6ngs/C54MdyB70rAqMVq1znuIjQBGbO51z9n0e0OjSchhYaHitZkwqigJqCH6E9YD1AgMBAAECggEAIVSueRqNepelygkvZN9DdHUW/wkt/12cXahuoLIlCs626B47uN3ktd7NMLLlJPTeNIA/Ypesx3GoHbGPUg4glfiU2uzWjTaj2sYbz2vmuLDEDO638veatYTbfUhptxe6UDpO/SGOFEWB5suSU5GZEsamhzH+K/wsc6WTT24LzcqRn1uYAT4UitdtC2zffpkOjB47e9qO1sAW2qyY7CnXn0h3tGERxbwjpwH3SJ5T6nS68KtXWbyULXkyilptaJDqxj02zIRvbRfmfXEMc8r9pgdnDfFQ7oSvlUWECWLFpwECDHgogT8DhF+fcoZIy4QyGoJVvpLAGGHMDEs1geSpjQKBgQD77Cz2oLio84z+MAh5QDzeQu1uX4YDgCPNMvmHOUPBT3n8Pq9JDZ/imqTnrHYnc5hKqQEh6GtQ2lrbAz7Um4U4MxUetwluokokDb8G9yBfQozPN7LZwuFfJp9D/zoZXufyP473vWgQCZB8drUhfmF9tKeWjQePgA20JNPSV+rvGwKBgQCKYU09zpgEmJ0PWmIQ1reqZyoINEFOsCwX7g8eeHMAdjTYUNCzt/UghYmIuR3pWUCLbwvhlZ0+e7fojNP4CfNEYQx3YzXsB7B1uNL5UpSjoNKelM6jEeDsK//kRMWmCdoUA2IergEu6mNjXIO3Fc78fVlN/tkZyQRdv8yrlXWBLwKBgD+zzPrgUVGHpJNyGfJvJ/Ub/2X1ibHA6UyuIyLqfBOZwULjpvdWFqP6btCWb5oyRMQ8UCj+2IQtcuQGwhCI8vrvD9wgdKYhK5ZKU4+zVeBAt9J+Rx+Bg/PHlGZhV5OqyAQdxk0m+/VyNbMDYXICvyxGTkpnhw3mV5DB7z41NRcZAoGAU9e4kSZHfSFqqA6/NCykg56WHPpsR1z+mlEm3/Ni2njEc/wjN4DSCK5gMnLW6LenH9RcgoXADEexmjkZhUOiHWAfyYZW+Xd/NxSQ33dlj+61LlhDCxKeEPpnxMrWZk+5zj5uiOAs31wsc9tuAtQ34UuhfFxY9gKRnqvDOoMH+wkCgYEA+ikIwlKwfEv/Bi0ZHvZxzuU87fnMb5PSXUrYUN2E8qX7TTp2gE8cgj9+MirTD+rhwopRE/T/YtF6nCc+jdaMd4Rl0Ou0L+PeQiqaK5+7GYIo1VVNagQZ5rfRWBVWuOQyWqv2EOsVDTQMczuSNC18OJ8ZCF1fWlYUIv6SLSVJIXI=";
            Logger.Writer("嘉恒翔财资系统：path" + path + "   configName" + configName);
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

        #region demo拉出来的代码随便测试
        public static void asd()
        {
            init();

            //完整JSON
            String dataJson = "{\"Head\":{\"Rqs_Jrnl_No\":\"22222222\",\"Page\":\"3\"},\"Data\":{\"sgnt\":\"1111\",\"aa\":[{\"bbb\":\"bbb\"},{\"ccc\":\"ccc\"}]}}";
            //String dataJson = "{\"Data\":{\"sgnt\":\"1111\"}}";
            // 发送请求并获取响应
            string res = NbcbSDK.send("", "productid", "getGeneralDownloadUrl", dataJson);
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

        #region  上传文件
        public class sendFileInfo
        {
            public string filename { get; set; }
        }

        /// <summary>
        /// 上传文件
        /// </summary>
        /// <returns></returns>
        public static QueryResult<QueryResultAtt_Data> sendFile(sendFileInfo query)
        {
            init();
            var result = NbcbSDK.sendFile("","", "open-filegateway", query.filename);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<QueryResultAtt_Data>>(result);
        }
        #endregion

        #region TT电汇
        public class easyRemitSubmitRef
        {
            /// <summary>
            /// 10位集团客户号
            /// 必须为财资系统十位集团客户号
            /// </summary>
            public string custId { get; set; }
            /// <summary>
            /// 交易流水号
            /// 8位日期+8位数字;唯一,用来防重
            /// </summary>
            public string serialNo { get; set; }
            /// <summary>
            /// 汇款类型
            /// 1-境外汇款
            /// 2-境内汇款
            /// </summary>
            public string remitType { get; set; }
            /// <summary>
            /// 转账类型
            /// 当汇款类型remitType为1即境外汇款时,该字段必输且有效;
            /// 1 - 境外银行
            /// 2 - 境内银行
            /// </summary>
            public string transferType { get; set; }
            /// <summary>
            /// 单位代码
            /// 4位数字
            /// </summary>
            public string corpCode { get; set; }
            /// <summary>
            /// 汇款地址
            /// 
            /// </summary>
            public string remitAddress { get; set; }
            /// <summary>
            /// 银行类型
            /// 9038-宁波银行四位编码
            /// </summary>
            public string bankType { get; set; }
            /// <summary>
            /// 业务类型
            /// 1-预约付款
            /// 2-货到付款
            /// 3-退款
            /// 4-其他
            /// 货到付款时, 需上传《企业报关核验信息表》.xsl
            /// </summary>
            public string payMode { get; set; }
            /// <summary>
            /// 预计报关日期
            /// 业务类型payMode是1即预付货款 , 预计报关日期必填;
            /// 报关日期不得早于当前日期;yyyy-MM-dd
            /// </summary>
            public string estimateDate { get; set; }
            /// <summary>
            /// 汇款币种
            /// 10大币种+其他,详见附录<<汇款币种编码>>;
            /// </summary>
            public string remitCurCode { get; set; }
            /// <summary>
            /// 小币种编码,
            /// 详见 12.12<<小币种编码>>;
            /// </summary>
            public string smallCurCode { get; set; }
            /// <summary>
            /// 是否同意小币种协议
            /// 同意 1 不同意 0(当交易币种为小币种时，该字段必传)
            /// </summary>
            public string smallCurAgreeFlg { get; set; }
            /// <summary>
            /// 汇款总金额
            /// 最多保留两位小数
            /// </summary>
            public string totalAmt { get; set; }
            /// <summary>
            /// 交易金额1
            /// 交易金额之和要与汇款总金额一致;最多保留两位小数
            /// </summary>
            public string transAmt { get; set; }
            /// <summary>
            /// 具体编码1
            /// 两个具体编码不能相同;
            /// 详见附录<<宁波银行具体编码表>>
            /// 6位数字
            /// </summary>
            public string subTransCode { get; set; }
            /// <summary>
            /// 商品名称1
            /// 具体编码subTransCode如果是121010、121020、121030时，该字段为必输;
            /// 只能输入中文或者英文;
            /// </summary>
            public string goods { get; set; }
            /// <summary>
            /// 交易金额2
            /// 交易金额之和要与汇款总金额一致;
            /// 最多保留两位小数
            /// </summary>
            public string transAmt2 { get; set; }
            /// <summary>
            /// 具体编码2
            /// 两个具体编码不能相同;
            /// 交易金额2 transAmt2不为空时, 该字段必输;
            /// 详见附录<<宁波银行具体编码表>>
            /// 6位数字
            /// </summary>
            public string subTransCode2 { get; set; }
            /// <summary>
            /// 商品名称2
            /// 具体编码subTransCode2如果是121010、121020、121030时，该字段为必输;
            /// 只能输入中文或者英文;
            /// </summary>
            public string goods2 { get; set; }
            /// <summary>
            /// 资金来源账号1
            /// 资金来源账号和支付金额要对应填写,不能只输入资金来源账号或者支付金额;
            /// 支付金额单位为汇款币种单位;
            /// 支付金额最多保留两位小数;
            /// 三个账户总金额要与汇款总金额一致;
            /// 所有账号要同属宁波银行,同属上送单位;
            /// 请从上到下依次填写账号;
            /// </summary>
            public string remitAcc { get; set; }
            /// <summary>
            /// 资金来源账号币种1
            /// 资金来源账号和支付金额要对应填写,不能只输入资金来源账号或者支付金额;
            /// 支付金额单位为汇款币种单位;
            /// 支付金额最多保留两位小数;
            /// 三个账户总金额要与汇款总金额一致;
            /// 所有账号要同属宁波银行,同属上送单位;
            /// 请从上到下依次填写账号;
            /// </summary>
            public string remitAccCur { get; set; }
            /// <summary>
            /// 支付金额1
            /// 资金来源账号和支付金额要对应填写,不能只输入资金来源账号或者支付金额;
            /// 支付金额单位为汇款币种单位;
            /// 支付金额最多保留两位小数;
            /// 三个账户总金额要与汇款总金额一致;
            /// 所有账号要同属宁波银行,同属上送单位;
            /// 请从上到下依次填写账号;
            /// </summary>
            public string curRemitAmt { get; set; }
            /// <summary>
            /// 扣款账号币种
            /// 资金来源账号和支付金额要对应填写,不能只输入资金来源账号或者支付金额;
            /// 支付金额单位为汇款币种单位;
            /// 支付金额最多保留两位小数;
            /// 三个账户总金额要与汇款总金额一致;
            /// 所有账号要同属宁波银行,同属上送单位;
            /// 请从上到下依次填写账号;
            /// </summary>
            public string costAccCur { get; set; }
            /// <summary>
            /// 资金来源账号2
            /// 资金来源账号和支付金额要对应填写,不能只输入资金来源账号或者支付金额;
            /// 支付金额单位为汇款币种单位;
            /// 支付金额最多保留两位小数;
            /// 三个账户总金额要与汇款总金额一致;
            /// 所有账号要同属宁波银行,同属上送单位;
            /// 请从上到下依次填写账号;
            /// </summary>
            public string remitAcc2 { get; set; }
            /// <summary>
            /// 支付金额2
            /// 
            /// </summary>
            public string curRemitAmt2 { get; set; }
            /// <summary>
            /// 资金来源账号3
            /// 资金来源账号和支付金额要对应填写,不能只输入资金来源账号或者支付金额;
            /// 支付金额单位为汇款币种单位;
            /// 支付金额最多保留两位小数;
            /// 三个账户总金额要与汇款总金额一致;
            /// 所有账号要同属宁波银行,同属上送单位;
            /// 请从上到下依次填写账号;
            /// </summary>
            public string remitAcc3 { get; set; }
            /// <summary>
            /// 支付金额3
            /// 资金来源账号和支付金额要对应填写,不能只输入资金来源账号或者支付金额;
            /// 支付金额单位为汇款币种单位;
            /// 支付金额最多保留两位小数;
            /// 三个账户总金额要与汇款总金额一致;
            /// 所有账号要同属宁波银行,同属上送单位;
            /// 请从上到下依次填写账号;
            /// </summary>
            public string curRemitAmt3 { get; set; }
            /// <summary>
            /// 是否使用代理行
            /// 1-是
            /// 0-否
            /// 汇款类型remitType为1即境外汇款时, 该字段必输且有效;
            /// </summary>
            public string isAgent { get; set; }
            /// <summary>
            /// 代理行账户
            /// 是否使用代理行isAgent为1时，该字段为必输
            /// </summary>
            public string agentAcc { get; set; }
            /// <summary>
            /// 代理行swift编号
            /// 是否使用代理行isAgent为1时，该字段为必输;
            /// 示例 ; BKNBCN2NXXX
            /// (宁波银行编号)
            /// </summary>
            public string agentBankSwiftCode { get; set; }
            /// <summary>
            /// 收款人开户行清算种类
            /// SWIFT ,
            /// BSB;
            /// 汇款币种remitCurCode为澳元，收款人常驻国家rcvCountryCode为澳大利亚时，该字段为必输且有效,默认为SWIFT
            /// </summary>
            public string rcvSettleType { get; set; }
            /// <summary>
            /// 收款人开户行代码
            /// 收款人开户行清算种类rcvSettleType为SWIFT时,需填写开户行swiftCode;
            /// 收款人开户行清算种类rcvSettleType为BSB时,详见<<BSB Code列表>>;
            /// 根据开户行代码查询出开户行名称和地址;
            /// </summary>
            public string rcvBankCode { get; set; }
            /// <summary>
            /// 收款人类型
            /// CNI-境内非居民个人
            /// CNO-境内非居民机构
            /// DEI-居民个人
            /// DEO-居民机构
            /// FIN-境外个人
            /// FOR-境外机构
            /// </summary>
            public string rcvType { get; set; }
            /// <summary>
            /// 收款人常驻国家
            /// 汇款类型remitType为1即境外汇款时,该字段为必输且有效;
            /// 详见<<常驻国家列表>>
            /// </summary>
            public string rcvCountryCode { get; set; }
            /// <summary>
            /// 收款人名称
            /// 
            /// </summary>
            public string rcvName { get; set; }
            /// <summary>
            /// 收款人地址
            /// 
            /// </summary>
            public string rcvAddress { get; set; }
            /// <summary>
            /// 收款人账号
            /// 
            /// </summary>
            public string rcvAcc { get; set; }
            /// <summary>
            /// 国内外费用承担
            /// OUR - 汇款人
            /// BEN - 收款人
            /// SHA - 共同
            /// </summary>
            public string costPayer { get; set; }
            /// <summary>
            /// 扣款账号
            /// 当国内外费用承担costPayer为汇款人、共同时，该字段为必输;
            /// 需为宁波银行账户;
            /// </summary>
            public string costAcc { get; set; }
            /// <summary>
            /// 是否全额到账
            /// 1 - 是
            /// 0 - 否
            /// 汇款类型remitType为1即境外汇款, 转账类型transferType为1即境外银行, 国内外费用承担costPayer为OUR即汇款人时, 该字段必输且有效;
            /// </summary>
            public string isFullPay { get; set; }
            /// <summary>
            /// 付汇性质
            /// 汇款类型remitType为2即境内汇款时,该字段必输且有效;详见附录<<付汇性质表>>
            /// </summary>
            public string paymentProp { get; set; }
            /// <summary>
            /// 用途
            /// 
            /// </summary>
            public string purpose { get; set; }
            /// <summary>
            /// 联系人
            /// 汇款类型remitType为2即境内汇款时,该字段有效;
            /// </summary>
            public string contacts { get; set; }
            /// <summary>
            /// 联系电话
            /// 汇款类型remitType为2即境内汇款时,该字段有效;
            /// </summary>
            public string contactPhone { get; set; }
            /// <summary>
            /// 是否保税货物项下付款
            /// 1-是
            /// 0-否
            /// </summary>
            public string payUnderFreeTax { get; set; }
            /// <summary>
            /// 合同发票信息集合
            /// start
            ///集合的最大长度是10
            ///格式见上送报文示例
            /// </summary>
            public string contractDtlList { get; set; }
            /// <summary>
            /// 合同号
            /// 具体编码subTransCode,subTransCode2是121010,121020,121030时该字段必输;合同号和发票号输入一个即可;
            /// </summary>
            public string contractNo { get; set; }
            /// <summary>
            /// 发票号
            /// 具体编码subTransCode,subTransCode2是121010,121020,121030时该字段必输;合同号和发票号输入一个即可;
            /// </summary>
            public string invoiceNo { get; set; }
            /// <summary>
            /// 发票金额
            /// 最多保留两位小数
            /// </summary>
            public string invoiceAmount { get; set; }
            /// <summary>
            /// 合同发票信息集合
            /// end
            ///集合的最大长度是10
            /// </summary>
            public string contractDtlList1 { get; set; }
            /// <summary>
            /// 汇款附言
            /// 
            /// </summary>
            public string postscript { get; set; }
            /// <summary>
            /// 文件上传编码
            /// 该参数为文件上传服务返回的结果；
            ///该交易的文件上传渠道号是“easyRemitSubmit”，
            ///文件上传接口详见《JAVA基础SDK的JAR模式开发者使用手册》3.2.2
            /// </summary>
            public List<String> fileUploadCodes { get; set; }

            /// <summary>
            /// 返回码
            /// 详见附录<<TT汇款提交接口响应码>>
            /// </summary>
            public string retCode { get; set; }
            /// <summary>
            /// 返回信息
            /// 详见附录<<TT汇款提交接口响应码>>
            /// </summary>
            public string retMsg { get; set; }



            ///// <summary>
            ///// 10位集团客户号
            ///// </summary>
            //public string custId { get; set; }
            ///// <summary>
            ///// 交易流水号
            ///// </summary>
            //public string serialNo { get; set; }
            ///// <summary>
            ///// 汇款类型
            ///// </summary>
            //public string remitType { get; set; }
            ///// <summary>
            ///// 转账类型
            ///// </summary>
            //public string transferType { get; set; }
            ///// <summary>
            ///// 单位代码
            ///// </summary>
            //public string corpCode { get; set; }
            ///// <summary>
            ///// 汇款地址
            ///// </summary>
            //public string remitAddress { get; set; }
            ///// <summary>
            ///// 银行类型
            ///// </summary>
            //public string bankType { get; set; }
            ///// <summary>
            ///// 业务类型
            ///// </summary>
            //public string payMode { get; set; }
            ///// <summary>
            ///// 预计报关日期
            ///// </summary>
            //public string estimateDate { get; set; }
            ///// <summary>
            ///// 汇款币种
            ///// </summary>
            //public string remitCurCode { get; set; }
            ///// <summary>
            ///// 汇款总金额
            ///// </summary>
            //public string totalAmt { get; set; }
            ///// <summary>
            ///// 交易金额1
            ///// </summary>
            //public string transAmt { get; set; }
            ///// <summary>
            ///// 具体编码1
            ///// </summary>
            //public string subTransCode { get; set; }
            ///// <summary>
            ///// 商品名称1
            ///// </summary>
            //public string goods { get; set; }
            ///// <summary>
            ///// 交易金额2
            ///// </summary>
            //public string transAmt2 { get; set; }
            ///// <summary>
            ///// 具体编码2
            ///// </summary>
            //public string subTransCode2 { get; set; }
            ///// <summary>
            ///// 商品名称2
            ///// </summary>
            //public string goods2 { get; set; }
            ///// <summary>
            ///// 资金来源账号1
            ///// </summary>
            //public string remitAcc { get; set; }
            ///// <summary>
            ///// 支付金额1
            ///// </summary>
            //public string curRemitAmt { get; set; }
            ///// <summary>
            ///// 资金来源账号2
            ///// </summary>
            //public string remitAcc2 { get; set; }
            ///// <summary>
            ///// 支付金额2
            ///// </summary>
            //public string curRemitAmt2 { get; set; }
            ///// <summary>
            ///// 资金来源账号3
            ///// </summary>
            //public string remitAcc3 { get; set; }
            ///// <summary>
            ///// 支付金额3
            ///// </summary>
            //public string curRemitAmt3 { get; set; }
            ///// <summary>
            ///// 是否使用代理行
            ///// </summary>
            //public string isAgent { get; set; }
            ///// <summary>
            ///// 代理行账户
            ///// </summary>
            //public string agentAcc { get; set; }
            ///// <summary>
            ///// 代理行swift编号
            ///// </summary>
            //public string agentBankSwiftCode { get; set; }
            ///// <summary>
            ///// 收款人开户行清算种类
            ///// </summary>
            //public string rcvSettleType { get; set; }
            ///// <summary>
            ///// 收款人开户行代码
            ///// </summary>
            //public string rcvBankCode { get; set; }
            ///// <summary>
            ///// 收款人类型
            ///// </summary>
            //public string rcvType { get; set; }
            ///// <summary>
            ///// 收款人常驻国家
            ///// </summary>
            //public string rcvCountryCode { get; set; }
            ///// <summary>
            ///// 收款人名称
            ///// </summary>
            //public string rcvName { get; set; }
            ///// <summary>
            ///// 收款人地址
            ///// </summary>
            //public string rcvAddress { get; set; }
            ///// <summary>
            ///// 收款人账号
            ///// </summary>
            //public string rcvAcc { get; set; }
            ///// <summary>
            ///// 国内外费用承担
            ///// </summary>
            //public string costPayer { get; set; }
            ///// <summary>
            ///// 扣款账号
            ///// </summary>
            //public string costAcc { get; set; }
            ///// <summary>
            ///// 是否全额到账
            ///// </summary>
            //public string isFullPay { get; set; }
            ///// <summary>
            ///// 付汇性质
            ///// </summary>
            //public string paymentProp { get; set; }
            ///// <summary>
            ///// 用途
            ///// </summary>
            //public string purpose { get; set; }
            ///// <summary>
            ///// 联系人
            ///// </summary>
            //public string contacts { get; set; }
            ///// <summary>
            ///// 联系电话
            ///// </summary>
            //public string contactPhone { get; set; }
            ///// <summary>
            ///// 是否保税货物项下付款
            ///// </summary>
            //public string payUnderFreeTax { get; set; }
            ///// <summary>
            ///// 合同发票信息集合
            ///// </summary>
            //public string contractDtlList { get; set; }
            ///// <summary>
            ///// 合同号
            ///// </summary>
            //public string contractNo { get; set; }
            ///// <summary>
            ///// 发票号
            ///// </summary>
            //public string invoiceNo { get; set; }
            ///// <summary>
            ///// 发票金额
            ///// </summary>
            //public string invoiceAmount { get; set; }
            ///// <summary>
            ///// 合同发票信息集合
            ///// </summary>
            ////public string contractDtlList { get; set; }
            ///// <summary>
            ///// 汇款附言
            ///// </summary>
            //public string postscript { get; set; }
            ///// <summary>
            ///// 文件上传编码
            ///// </summary>
            //public string fileUploadCodes { get; set; }
        }

        /// <summary>
        /// TT电汇
        /// </summary>
        /// <returns></returns>
        public static QueryResult<QueryResult_Data> easyRemitSubmit(easyRemitSubmitRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "tmsForex", "easyRemitSubmit", json);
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

        #region 汇出汇款查询接口
        public static QueryResult<easyRemitListQueryResult> easyRemitListQuery(easyRemitListQueryRef query)
        {
            init();
            var obj = new
            {
                Data = query
            };
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
            var result = NbcbSDK.send("", "easyRemitListQuery", "easyRemitListQuery", json);
            return Newtonsoft.Json.JsonConvert.DeserializeObject<QueryResult<easyRemitListQueryResult>>(result);
        }

        public class easyRemitListQueryResult
        {
            /// <summary>
            /// 返回状态码
            /// </summary>
            public string retCode { get; set; }
            /// <summary>
            /// 返回信息
            /// </summary>
            public string retMsg { get; set; }

            /// <summary>
            /// 每页条数
            /// </summary>
            public string pageSize { get; set; }

            /// <summary>
            ///当前页数
            /// </summary>
            public string currentPage { get; set; }

            /// <summary>
            /// 业务总条数
            /// </summary>
            public string totalSize { get; set; }

            /// <summary>
            /// 总页数
            /// </summary>
            public string totalPage { get; set; }

            /// <summary>
            /// 列表集合
            /// </summary>
            public List<EasyRemitQueryInfo> list { get; set; }
        }

        public class EasyRemitQueryInfo
        {
            /// <summary>
            /// 银行流水号
            /// </summary>
            public string refNo { get; set; }

            /// <summary>
            /// 单位名称
            /// </summary>
            public string corpName { get; set; }

            /// <summary>
            /// 汇款日期
            /// </summary>
            public string transDate { get; set; }

            /// <summary>
            /// 汇款币种
            /// 01 人民币20 美元90 澳元50 欧元40 日元60 英镑30 港币91 新加坡元80 加拿大元70 瑞士法郎
            /// </summary>
            public string remitCurCode { get; set; }

            /// <summary>
            /// 汇款金额
            /// </summary>
            public decimal amt { get; set; }

            // <summary>
            /// 出账账号
            /// </summary>
            public string payAcc { get; set; }

            // <summary>
            /// 交易状态
            /// 1：已汇出0：未汇出
            /// </summary>
            public string status { get; set; }

            // <summary>
            /// GPI 状态
            /// G000-转汇行已中转ACCC-转汇行已入账RJCT-已退款G0002/G0003/G0004-处
            /// </summary>
            public string gpiStatus { get; set; }
        }

       
        public class easyRemitListQueryRef
        {
            public string custId { set; get; }
            public string corpCode { set; get; }
            public string payAcc { set; get; }
            public string remitCurCode { set; get; }
            public string beginAmt { set; get; }
            public string endAmt { set; get; }
            public string beginDate { set; get; }
            public string endDate { set; get; }
            public string pageSize { get; set; }
            public string currentPage { get; set; }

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

    public class QueryResultAtt_Data
    {
        public string data { get; set; }
        public string retCode { get; set; }

    }

    public class QueryResult<T>
    {
        public QueryResult_Head Head { get; set; }
        public T Data { get; set; }

    }
    #endregion
}
