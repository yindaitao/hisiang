using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Security;
using System.Security.Cryptography.X509Certificates;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.InvoiceParserSerivces
{
    /// <summary>
    /// 阿里云服务
    /// </summary>
    public class AliInvoiceService
    {


        public static string JSONParser(string jsonString)
        {
            var resultJSONString = string.Empty;
            object resultObj = null;
            var objs = Newtonsoft.Json.JsonConvert.DeserializeObject<JsonResult>(jsonString);
            #region 重新封装

            var obj = objs.subMsgs.FirstOrDefault();
            var invoiceJsonString = obj.result.ToString();
            if (obj.type == "增值税发票")
            {
                foreach (var dic in InvoiceFieldMapping())
                {
                    invoiceJsonString = invoiceJsonString.Replace(dic.Key, dic.Value);
                }
                resultObj = InvoiceJSONParser(invoiceJsonString);
            }
            if (obj.type == "火车票")
            {
                foreach (var dic in TrainFieldMapping())
                {
                    invoiceJsonString = invoiceJsonString.Replace(dic.Key, dic.Value);
                }
                resultObj = TrainJSONParser(invoiceJsonString);
            }
            #endregion
            resultJSONString = Newtonsoft.Json.JsonConvert.SerializeObject(new
            {
                type = obj.type,
                data = resultObj
            });
            return resultJSONString;
        }

        private static Invoice InvoiceJSONParser(string jsonString)
        {
            var de = Newtonsoft.Json.JsonConvert.DeserializeObject<DataEntity>(jsonString);
            #region invoice
            var inv = new Invoice
            {
                InvoiceCode = de.data.InvoiceCode,
                InvoiceNo = de.data.InvoiceNo,
                InvoiceDate = de.data.InvoiceDate,
                CheckCode = de.data.CheckCode,
                Amount = de.data.Amount,
                AmountZH = de.data.AmountZH,
                AmountVat = de.data.AmountVat,
                Vat = de.data.Vat,
                VendorName = de.data.VendorName,
                VendorTaxNo = de.data.VendorTaxNo,
                VendorAdd = de.data.VendorAdd,
                VendorBank = de.data.VendorBank,
                SaleName = de.data.SaleName,
                SaleTaxNo = de.data.SaleTaxNo,
                SaleAdd = de.data.SaleAdd,
                SaleBank = de.data.SaleBank,
                PeperNo = de.data.PeperNo,
                InvoiceType = de.data.InvoiceType,
                InvoiceDetail = new List<InvoiceDetail>(),
                Batch = de.data.InvoiceInfo.Batch,
                Year = de.data.InvoiceInfo.Year,
                TaxHome = de.data.InvoiceInfo.TaxHome,
                InvoiceIndustry = de.data.InvoiceInfo.InvoiceIndustry,
                Denomination = de.data.InvoiceInfo.Denomination,
                Area = de.data.InvoiceInfo.Area,
                InvoiceCategory = de.data.InvoiceInfo.InvoiceCategory
            };
            #region line detail
            foreach (var detail in de.data.InvoiceDetail)
            {
                inv.InvoiceDetail.Add(new InvoiceDetail
                {
                    Item = detail.Item,
                    Standend = detail.Standend,
                    Unit = detail.Unit,
                    Qty = detail.Qty,
                    Price = detail.Price,
                    Amount = detail.Amount,
                    VatRate = detail.VatRate,
                    Vat = detail.Vat
                });
            }
            #endregion
            #endregion
            return inv;
        }

        private static Train TrainJSONParser(string jsonString)
        {
            var de = Newtonsoft.Json.JsonConvert.DeserializeObject<TraDataEntity>(jsonString);
            #region Train
            var Tra = new Train
            {
                StartPlace = de.data.StartPlace,
                EndPlace = de.data.EndPlace,
                TrainNumber = de.data.TrainNumber,
                StartPlaceCn = de.data.StartPlaceCn,
                EndPlaceCn = de.data.EndPlaceCn,
                StartTime = de.data.StartTime,
                SeatNo = de.data.SeatNo,
                Amount = de.data.Amount,
                SeatType = de.data.SeatType,
                Person = de.data.Person,
                TicketNo = de.data.TicketNo
            };
            return Tra;
            #endregion
        }
        //    #region line detail
        //    foreach (var detail in de.data.InvoiceDetail)
        //    {
        //        inv.InvoiceDetail.Add(new InvoiceDetail
        //        {
        //            Item = detail.Item,
        //            Standend = detail.Standend,
        //            Unit = detail.Unit,
        //            Qty = detail.Qty,
        //            Price = detail.Price,
        //            Amount = detail.Amount,
        //            VatRate = detail.VatRate,
        //            Vat = detail.Vat
        //        });
        //    }
        //    #endregion


        #region 字段映射
        /// <summary>
        /// 发票字段映射
        /// </summary>
        /// <returns></returns>
        private static Dictionary<string, string> InvoiceFieldMapping()
        {
            var dic = new Dictionary<string, string>();
            dic.Add("发票代码", "InvoiceCode");
            dic.Add("发票号码", "InvoiceNo");
            dic.Add("开票日期", "InvoiceDate");
            dic.Add("校验码", "CheckCode");
            dic.Add("发票金额", "Amount");
            dic.Add("大写金额", "AmountZH");
            dic.Add("发票税额", "AmountVat");
            dic.Add("不含税金额", "Vat");
            dic.Add("受票方名称", "VendorName");
            dic.Add("受票方税号", "VendorTaxNo");
            dic.Add("受票方地址、电话", "VendorAdd");
            dic.Add("受票方开户行、账号", "VendorBank");
            dic.Add("销售方名称", "SaleName");
            dic.Add("销售方税号", "SaleTaxNo");
            dic.Add("销售方地址、电话", "SaleAdd");
            dic.Add("销售方开户行、账号", "SaleBank");
            dic.Add("联次", "PeperNo");
            dic.Add("发票类型", "InvoiceType");
            dic.Add("发票详单", "InvoiceDetail");
            dic.Add("货物或应税劳务、服务名称", "Item");
            dic.Add("规格型号", "Standend");
            dic.Add("单位", "Unit");
            dic.Add("数量", "Qty");
            dic.Add("单价", "Price");
            dic.Add("金额", "Amount");
            dic.Add("税率", "VatRate");
            dic.Add("税额", "Vat");
            dic.Add("InvoiceCode解析", "InvoiceInfo");
            dic.Add("批次号", "Batch");
            dic.Add("年份", "Year");
            dic.Add("税务局代码", "TaxHome");
            dic.Add("发票行业代码", "InvoiceIndustry");
            dic.Add("金额版", "Denomination");
            dic.Add("行政区划代码", "Area");
            dic.Add("发票类别代码", "InvoiceCategory");
            return dic;
        }

        /// <summary>
        /// 火车票字段映射
        /// </summary>
        /// <returns></returns>
        private static Dictionary<string, string> TrainFieldMapping()
        {
            var dic = new Dictionary<string, string>();
            dic.Add("出发站", "StartPlace");
            dic.Add("到达站", "EndPlace");
            dic.Add("车次", "TrainNumber");
            dic.Add("StartPlace拼音", "StartPlaceCn");
            dic.Add("EndPlace拼音", "EndPlaceCn");
            dic.Add("开车时间", "StartTime");
            dic.Add("座位号", "SeatNo");
            dic.Add("票价", "Amount");
            dic.Add("座位类型", "SeatType");
            dic.Add("旅客信息", "Person");
            dic.Add("票号", "TicketNo");
            return dic;
        }
        #endregion



        #region
        private const String host = "https://ocrapi-mixed-multi-invoice.taobao.com";
        private const String path = "/ocrservice/mixedMultiInvoice";
        private const String method = "POST";
        private const String appcode = "af7fe7e62cc1456cb75e0cc406a72507";
        #endregion

        #region parser
        /// <summary>
        /// /
        /// </summary>
        /// <param name="base64String"></param>
        /// <returns></returns>
        public static string ImageParser(string base64String)
        {
            var rb = new RequestBody
            {
                img = base64String
            };
            String querys = "";
            String bodys = Newtonsoft.Json.JsonConvert.SerializeObject(rb);
            String url = host + path;
            HttpWebRequest httpRequest = null;
            HttpWebResponse httpResponse = null;

            if (0 < querys.Length)
            {
                url = url + "?" + querys;
            }

            if (host.Contains("https://"))
            {
                ServicePointManager.ServerCertificateValidationCallback = new RemoteCertificateValidationCallback(CheckValidationResult);
                httpRequest = (HttpWebRequest)WebRequest.CreateDefault(new Uri(url));
            }
            else
            {
                httpRequest = (HttpWebRequest)WebRequest.Create(url);
            }
            httpRequest.Method = method;
            httpRequest.Headers.Add("Authorization", "APPCODE " + appcode);
            //根据API的要求，定义相对应的Content-Type
            httpRequest.ContentType = "application/json; charset=UTF-8";
            if (0 < bodys.Length)
            {
                byte[] data = Encoding.UTF8.GetBytes(bodys);
                using (var rs = httpRequest.GetRequestStream())
                {
                    rs.Write(data, 0, data.Length);
                }
            }
            try
            {
                httpResponse = (HttpWebResponse)httpRequest.GetResponse();
            }
            catch (WebException ex)
            {
                httpResponse = (HttpWebResponse)ex.Response;
            }
            var stream = httpResponse.GetResponseStream();
            var reader = new StreamReader(stream, Encoding.GetEncoding("utf-8"));
            var jsonString = reader.ReadToEnd();
            #region 解析
            var er = Newtonsoft.Json.JsonConvert.DeserializeObject<errorResult>(jsonString);
            if (er.error_code != null && er.error_msg != null) throw new Exception($"code:{er.error_code};msg:{er.error_msg}");
            #endregion
            var resultJSONString = JSONParser(jsonString);
            return resultJSONString;
        }


        private static bool CheckValidationResult(object sender, X509Certificate certificate, X509Chain chain, SslPolicyErrors errors)
        {
            return true;
        }

        /// <summary>
        /// 请求参数
        /// </summary>
        private class RequestBody
        {
            //图像数据：base64编码，要求base64编码后大小不超过4M，最短边至少15px，最长边最大4096px，支持jpg/png/bmp格式，和url参数只能同时存在一个
            public string img { get; set; }
            //图像url地址：图片完整URL，URL长度不超过1024字节，URL对应的图片base64编码后大小不超过4M，最短边至少15px，最长边最大4096px，支持jpg/png/bmp格式，和img参数只能同时存在一个
            public string url { get; set; }
            //是否需要识别结果中每一行的置信度，默认不需要。 true：需要 false：不需要
            public bool prob { get; set; }
            //是否需要单字识别功能，默认不需要。 true：需要 false：不需要
            public bool charInfo { get; set; }
            //是否需要自动旋转功能，默认不需要。 true：需要 false：不需要
            public bool rotate { get; set; }
            //是否需要表格识别功能，默认不需要。 true：需要 false：不需要
            public bool table { get; set; }
            //字块返回顺序，false表示从左往右，从上到下的顺序，true表示从上到下，从左往右的顺序，默认false
            public bool sortPage { get; set; }
        }

        #endregion

        #region model
        #region JSON model
        /// <summary>
        /// JSON对象
        /// </summary>
        private class JsonResult
        {
            public int count { get; set; }
            public List<JsonData> subMsgs { get; set; }
        }

        /// <summary>
        /// 发票
        /// </summary>
        private class JsonData
        {
            public int index { get; set; }
            public object result { get; set; }
            public string type { get; set; }
        }

        #endregion
        /// <summary>
        /// 发票实体中间层
        /// </summary>
        private class DataEntity
        {
            public InvEntity data { get; set; }
        }
        /// <summary>
        /// 火车票实体中间层
        /// </summary>
        private class TraDataEntity
        {
            public TraEntity data { get; set; }
        }

        #region 增值税发票
        /// <summary>
        /// 火发票实体
        /// </summary>
        private class TraEntity 
        {
            public string StartPlace { get; set; }
            public string EndPlace { get; set; }
            public string TrainNumber { get; set; }
            public string StartPlaceCn { get; set; }
            public string EndPlaceCn { get; set; }
            public string StartTime { get; set; }
            public string SeatNo { get; set; }
            public string Amount { get; set; }
            public string SeatType { get; set; }
            public string Person { get; set; }
            public string TicketNo { get; set; }
        }
        /// <summary>
        /// 发票实体
        /// </summary>
        private class InvEntity
        {
            public string InvoiceCode { get; set; }
            public string InvoiceNo { get; set; }
            public string InvoiceDate { get; set; }
            public string CheckCode { get; set; }
            public string Amount { get; set; }
            public string AmountZH { get; set; }
            public string AmountVat { get; set; }
            public string Vat { get; set; }
            public string VendorName { get; set; }
            public string VendorTaxNo { get; set; }
            public string VendorAdd { get; set; }
            public string VendorBank { get; set; }
            public string SaleName { get; set; }
            public string SaleTaxNo { get; set; }
            public string SaleAdd { get; set; }
            public string SaleBank { get; set; }
            public string PeperNo { get; set; }
            public string InvoiceType { get; set; }
            public List<InvDetail> InvoiceDetail { get; set; }
            public InvInfo InvoiceInfo { get; set; }
        }

        /// <summary>
        /// 发票详单
        /// </summary>
        private class InvDetail
        {
            public string Item { get; set; }
            public string Standend { get; set; }
            public string Unit { get; set; }
            public string Qty { get; set; }
            public string Price { get; set; }
            public string Amount { get; set; }
            public string VatRate { get; set; }
            public string Vat { get; set; }

        }

        /// <summary>
        /// 发票代码解析
        /// </summary>
        private class InvInfo
        {
            public string Batch { get; set; }
            public string Year { get; set; }
            public string TaxHome { get; set; }
            public string InvoiceIndustry { get; set; }
            public string Denomination { get; set; }
            public string Area { get; set; }
            public string InvoiceCategory { get; set; }
        }
        #endregion

        private class errorResult
        {
            public string error_code { get; set; }
            public string error_msg { get; set; }
        }
        #endregion

    }
}
