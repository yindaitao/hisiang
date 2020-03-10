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

        private const String host = "https://ocrapi-mixed-multi-invoice.taobao.com";
        private const String path = "/ocrservice/mixedMultiInvoice";
        private const String method = "POST";
        private const String appcode = "af7fe7e62cc1456cb75e0cc406a72507";

        public static List<InvoiceList> ImageParser(string base64String)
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
            foreach (var dic in fieldMapping())
            {
                jsonString = jsonString.Replace(dic.Key, dic.Value);
            }
            var objs = Newtonsoft.Json.JsonConvert.DeserializeObject<JsonEntity>(jsonString);
            #region 重新封装
            var invoiceList = new List<InvoiceList>();
            foreach (var obj in objs.subMsgs)
            {
                #region invoice
                var inv = new Invoice
                {
                    InvoiceCode = obj.result.data.InvoiceCode,
                    InvoiceNo = obj.result.data.InvoiceNo,
                    InvoiceDate = obj.result.data.InvoiceDate,
                    CheckCode = obj.result.data.CheckCode,
                    Amount = obj.result.data.Amount,
                    AmountZH = obj.result.data.AmountZH,
                    AmountVat = obj.result.data.AmountVat,
                    Vat = obj.result.data.Vat,
                    VendorName = obj.result.data.VendorName,
                    VendorTaxNo = obj.result.data.VendorTaxNo,
                    VendorAdd = obj.result.data.VendorAdd,
                    VendorBank = obj.result.data.VendorBank,
                    SaleName = obj.result.data.SaleName,
                    SaleTaxNo = obj.result.data.SaleTaxNo,
                    SaleAdd = obj.result.data.SaleAdd,
                    SaleBank = obj.result.data.SaleBank,
                    PeperNo = obj.result.data.PeperNo,
                    InvoiceType = obj.result.data.InvoiceType,
                    InvoiceDetail = new List<InvoiceDetail>(),
                    Batch = obj.result.data.InvoiceInfo.Batch,
                    Year = obj.result.data.InvoiceInfo.Year,
                    TaxHome = obj.result.data.InvoiceInfo.TaxHome,
                    InvoiceIndustry = obj.result.data.InvoiceInfo.InvoiceIndustry,
                    Denomination = obj.result.data.InvoiceInfo.Denomination,
                    Area = obj.result.data.InvoiceInfo.Area,
                    InvoiceCategory = obj.result.data.InvoiceInfo.InvoiceCategory
                };
                #region line detail
                foreach (var detail in obj.result.data.InvoiceDetail)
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

                var invs = new List<Invoice>
                    {
                        inv
                    };
                invoiceList.Add(new InvoiceList
                {
                    index = obj.index,
                    Invoices = invs
                });

            }
            #endregion
            return invoiceList;
        }

        private static bool CheckValidationResult(object sender, X509Certificate certificate, X509Chain chain, SslPolicyErrors errors)
        {
            return true;
        }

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


        /// <summary>
        /// 字段映射
        /// </summary>
        /// <returns></returns>
        private static Dictionary<string, string> fieldMapping()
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

        #region model
        #region invoice model
        /// <summary>
        /// JSON对象
        /// </summary>
        private class JsonEntity
        {
            public int count { get; set; }
            public List<InvResult> subMsgs { get; set; }
        }

        /// <summary>
        /// 发票
        /// </summary>
        private class InvResult
        {
            public int index { get; set; }
            public InvMidEntity result { get; set; }
        }

        /// <summary>
        /// 发票实体中间层
        /// </summary>
        private class InvMidEntity
        {
            public InvEntity data { get; set; }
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
