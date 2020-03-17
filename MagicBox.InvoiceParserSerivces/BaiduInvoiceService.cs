using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using System.Web;

namespace MagicBox.InvoiceParserSerivces
{

    public class BaiduInvoiceService
    {

        // 调用getAccessToken()获取的 access_token建议根据expires_in 时间 设置缓存
        // 返回token示例
        public static String TOKEN = "24.adda70c11b9786206253ddb70affdc46.2592000.1493524354.282335-1234567";

        // 百度云中开通对应服务应用的 API Key 建议开通应用的时候多选服务
        private static String clientId = "igyg3Smb13iPGSwvxzayrH6L";
        // 百度云中开通对应服务应用的 Secret Key
        private static String clientSecret = "WdjmDZ2dEhTsN5HG5Q1hW7V6HWO6tKSr";

        private static String getAccessToken()
        {
            String authHost = "https://aip.baidubce.com/oauth/2.0/token";
            HttpClient client = new HttpClient();
            List<KeyValuePair<String, String>> paraList = new List<KeyValuePair<string, string>>();
            paraList.Add(new KeyValuePair<string, string>("grant_type", "client_credentials"));
            paraList.Add(new KeyValuePair<string, string>("client_id", clientId));
            paraList.Add(new KeyValuePair<string, string>("client_secret", clientSecret));

            HttpResponseMessage response = client.PostAsync(authHost, new FormUrlEncodedContent(paraList)).Result;
            String result = response.Content.ReadAsStringAsync().Result;
            Console.WriteLine(result);
            return result;
        }

        /// <summary>
        /// 票据解析
        /// </summary>
        /// <param name="FilePath"></param>
        /// <returns></returns>
        public static string ImageParser(string FilePath)
        {
            // 图片的base64编码
            string base64 = getFileBase64(FilePath);
            return ImageParserForBase64String(FilePath);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="base64"></param>
        /// <returns></returns>
        public static string ImageParserForBase64String(string base64)
        {
            string token = getAccessToken();// "[调用鉴权接口获取的token]";
            var objs = Newtonsoft.Json.JsonConvert.DeserializeObject<tokens>(token);
            string access_token = objs.access_token;

            //string host = "https://aip.baidubce.com/rest/2.0/ocr/v1/vat_invoice?access_token=" + access_token;
            string host = "https://aip.baidubce.com/rest/2.0/solution/v1/iocr/recognise/finance?access_token=" + access_token;
            Encoding encoding = Encoding.Default;
            HttpWebRequest request = (HttpWebRequest)WebRequest.Create(host);
            request.ContentType = "application/x-www-form-urlencoded";
            request.Method = "post";
            request.KeepAlive = true;

            //sadasdasd
            int detectorId = 0;
            String detector_bodys = "access_token=" + access_token + "&detectorId=" + detectorId + "&image=" + HttpUtility.UrlEncode(base64);


            String str = "image=" + HttpUtility.UrlEncode(base64);
            byte[] btBodys = Encoding.UTF8.GetBytes(detector_bodys);
            request.ContentLength = btBodys.Length;
            request.GetRequestStream().Write(btBodys, 0, btBodys.Length);
            HttpWebResponse response = (HttpWebResponse)request.GetResponse();
            StreamReader reader = new StreamReader(response.GetResponseStream(), Encoding.UTF8);
            string result = reader.ReadToEnd();
            var resultObjJSONString = BaiduInvoiceService.JSONParser(result);
            return resultObjJSONString;
        }

        private static String getFileBase64(String fileName)
        {
            FileStream filestream = new FileStream(fileName, FileMode.Open);
            byte[] arr = new byte[filestream.Length];
            filestream.Read(arr, 0, (int)filestream.Length);
            string baser64 = Convert.ToBase64String(arr);
            filestream.Close();
            return baser64;
        }

        public static string JSONParser(string jsonString)
        {
            var resultObjString = string.Empty;

            var objs = Newtonsoft.Json.JsonConvert.DeserializeObject<JsonResult>(jsonString);
            var data = objs.data;
            var lines = data.ret;
            var SecondObj = lines.FirstOrDefault();

            #region  给实体赋值 
            //inv.InvoiceCode = reff.InvoiceCode;
            //inv.InvoiceNo = reff.InvoiceNum;
            //inv.InvoiceDate = reff.InvoiceDate;
            //inv.CheckCode = reff.CheckCode;
            //inv.Amount = reff.AmountInFiguers;
            //inv.AmountZH = reff.AmountInWords;
            //inv.AmountVat = reff.TotalTax;
            //inv.Vat = reff.TotalAmount;
            //inv.VendorName = reff.PurchaserName;
            //inv.VendorTaxNo = reff.PurchaserRegisterNum;
            //inv.VendorAdd = reff.PurchaserAddress;
            //inv.VendorBank = reff.PurchaserBank;
            //inv.SaleName = reff.SellerName;
            //inv.SaleTaxNo = reff.SellerRegisterNum;
            //inv.SaleAdd = reff.SellerAddress;
            //inv.SaleBank = reff.SellerBank;
            ////没有联次
            ////inv.PeperNo = reff.InvoiceCode;
            //inv.InvoiceType = reff.InvoiceType;
            //inv.InvoiceCode = reff.InvoiceCode;
            //inv.InvoiceDetail = new List<InvoiceDetail>();

            //for (int i = 0; i < CommodityAmount.Count; i++)
            //{
            //    inv.InvoiceDetail.Add(new InvoiceDetail
            //    {
            //        Unit = CommodityUnit[i].word,
            //        Qty = CommodityNum[i].word,
            //        Price = CommodityPrice[i].word,
            //        Amount = CommodityAmount[i].word,
            //        VatRate = CommodityTaxRate[i].word,
            //        Vat = CommodityTax[i].word,
            //    });
            //}
            #endregion

            #region 判断发票类型
            if (SecondObj.templateName == "增值税发票")
            {

                var invJsonString = SecondObj.ret;

                var inv = new Invoice();
                inv.InvoiceCode = SecondObj.ret.Where(key => key.word_name == "InvoiceCode").FirstOrDefault().word;
                inv.InvoiceNo = SecondObj.ret.Where(key => key.word_name == "InvoiceNum").FirstOrDefault().word;
                inv.InvoiceDate = SecondObj.ret.Where(key => key.word_name == "InvoiceDate").FirstOrDefault().word;
                inv.CheckCode = SecondObj.ret.Where(key => key.word_name == "CheckCode").FirstOrDefault().word;

                inv.Amount = SecondObj.ret.Where(key => key.word_name == "AmountInFiguers").FirstOrDefault().word;
                inv.AmountZH = SecondObj.ret.Where(key => key.word_name == "AmountInWords").FirstOrDefault().word;

                inv.AmountVat = SecondObj.ret.Where(key => key.word_name == "TotalTax").FirstOrDefault().word;

                inv.Vat = SecondObj.ret.Where(key => key.word_name == "TotalAmount").FirstOrDefault().word;

                inv.VendorName = SecondObj.ret.Where(key => key.word_name == "PurchaserName").FirstOrDefault().word;

                inv.VendorTaxNo = SecondObj.ret.Where(key => key.word_name == "PurchaserRegisterNum").FirstOrDefault().word;

                inv.VendorAdd = SecondObj.ret.Where(key => key.word_name == "PurchaserAddress").FirstOrDefault().word;

                inv.VendorBank = SecondObj.ret.Where(key => key.word_name == "PurchaserBank").FirstOrDefault().word;

                inv.SaleName = SecondObj.ret.Where(key => key.word_name == "SellerName").FirstOrDefault().word;

                inv.SaleTaxNo = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;

                inv.SaleAdd = SecondObj.ret.Where(key => key.word_name == "SellerAddress").FirstOrDefault().word;

                inv.SaleBank = SecondObj.ret.Where(key => key.word_name == "SellerBank").FirstOrDefault().word;


                inv.InvoiceDetail = new List<InvoiceDetail>();

                //没有联次
                //inv.PeperNo = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;

                inv.InvoiceType = SecondObj.ret.Where(key => key.word_name == "InvoiceType").FirstOrDefault().word;

                //inv.InvoiceDetail = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;

                inv.InvoiceDetail.Add(new InvoiceDetail
                {

                    Item = invJsonString.Where(key => key.word_name == "CommodityName#1#1").FirstOrDefault().word,
                    //规格型号没有
                    //Standend = invJsonString.Where(key => key.word_name == "InvoiceType").FirstOrDefault().word,

                    Unit = invJsonString.Where(key => key.word_name == "CommodityUnit#1#1").FirstOrDefault().word,
                    Qty = invJsonString.Where(key => key.word_name == "CommodityNum#1#1").FirstOrDefault().word,
                    Price = invJsonString.Where(key => key.word_name == "CommodityPrice#1#1").FirstOrDefault().word,
                    Amount = invJsonString.Where(key => key.word_name == "CommodityAmount#1#1").FirstOrDefault().word,
                    VatRate = invJsonString.Where(key => key.word_name == "CommodityTaxRate#1#1").FirstOrDefault().word,
                    Vat = invJsonString.Where(key => key.word_name == "CommodityTax#1#1").FirstOrDefault().word,
                });
                //baidu没有发票信息
                //inv.InvoiceInfo = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;
                //inv.Batch = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;
                //inv.Year = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;
                //inv.TaxHome = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;
                //inv.InvoiceIndustry = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;
                //inv.Denomination = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;
                //inv.Area = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;
                //inv.InvoiceCategory = SecondObj.ret.Where(key => key.word_name == "SellerRegisterNum").FirstOrDefault().word;

                inv.Invoice_Type = "增值税发票";
                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(inv);
            }
            if (SecondObj.templateName == "卷票")
            {

                var rollJsonString = SecondObj.ret;
                var roll = new RollTicket();
                roll.TotalTax = SecondObj.ret.Where(key => key.word_name == "TotalTax").FirstOrDefault().word;
                roll.InvoiceCode = SecondObj.ret.Where(key => key.word_name == "InvoiceCode").FirstOrDefault().word;
                roll.InvoiceDate = SecondObj.ret.Where(key => key.word_name == "InvoiceDate").FirstOrDefault().word;
                roll.CommodityName = SecondObj.ret.Where(key => key.word_name == "CommodityName").FirstOrDefault().word;
                roll.InvoiceNum = SecondObj.ret.Where(key => key.word_name == "InvoiceNum").FirstOrDefault().word;
                roll.InvoiceType = SecondObj.ret.Where(key => key.word_name == "InvoiceType").FirstOrDefault().word;

                roll.Invoice_Type = "卷票";

                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(roll);
            }
            if (SecondObj.templateName == "火车票")
            {
                var TrainJsonString = SecondObj.ret;
                var tra = new Train();

                tra.StartPlace = SecondObj.ret.Where(key => key.word_name == "starting_station").FirstOrDefault().word;
                tra.EndPlace = SecondObj.ret.Where(key => key.word_name == "destination_station").FirstOrDefault().word;
                tra.TrainNumber = SecondObj.ret.Where(key => key.word_name == "train_num").FirstOrDefault().word;
                tra.Date = SecondObj.ret.Where(key => key.word_name == "date").FirstOrDefault().word;
                tra.SeatNo = SecondObj.ret.Where(key => key.word_name == "seat_num").FirstOrDefault().word;
                tra.Amount = SecondObj.ret.Where(key => key.word_name == "ticket_rates").FirstOrDefault().word;
                tra.SeatType = SecondObj.ret.Where(key => key.word_name == "seat_category").FirstOrDefault().word;
                tra.Person = SecondObj.ret.Where(key => key.word_name == "name").FirstOrDefault().word;
                tra.TicketNo = SecondObj.ret.Where(key => key.word_name == "ticket_num").FirstOrDefault().word;

                tra.Invoice_Type = "火车票";

                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(tra);
            }
            if (SecondObj.templateName == "定额发票")
            {
                var QuoInvoiceJsonString = SecondObj.ret;
                var quo = new QuotaInvoice();

                quo.invoice_code = SecondObj.ret.Where(key => key.word_name == "invoice_code").FirstOrDefault().word;
                quo.invoice_rate = SecondObj.ret.Where(key => key.word_name == "invoice_rate").FirstOrDefault().word;
                quo.invoice_number = SecondObj.ret.Where(key => key.word_name == "invoice_number").FirstOrDefault().word;
                quo.avg_score = SecondObj.ret.Where(key => key.word_name == "avg_score").FirstOrDefault().word;

                quo.Invoice_Type = "定额发票";

                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(quo);
            }
            if (SecondObj.templateName == "出租车发票")
            {
                var TaxiInvoiceJsonString = SecondObj.ret;
                var tax = new TaxiInvoice();

                tax.TotalFare = SecondObj.ret.Where(key => key.word_name == "TotalFare").FirstOrDefault().word;
                tax.TaxiNum = SecondObj.ret.Where(key => key.word_name == "TaxiNum").FirstOrDefault().word;
                tax.InvoiceCode = SecondObj.ret.Where(key => key.word_name == "InvoiceCode").FirstOrDefault().word;
                tax.Time = SecondObj.ret.Where(key => key.word_name == "Time").FirstOrDefault().word;
                tax.FuelOilSurcharge = SecondObj.ret.Where(key => key.word_name == "FuelOilSurcharge").FirstOrDefault().word;
                tax.Date = SecondObj.ret.Where(key => key.word_name == "Date").FirstOrDefault().word;
                tax.Fare = SecondObj.ret.Where(key => key.word_name == "Fare").FirstOrDefault().word;
                tax.InvoiceNum = SecondObj.ret.Where(key => key.word_name == "InvoiceNum").FirstOrDefault().word;
                tax.CallServiceSurcharge = SecondObj.ret.Where(key => key.word_name == "CallServiceSurcharge").FirstOrDefault().word;

                tax.Invoice_Type = "出租车发票";

                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(tax);
            }
            if (SecondObj.templateName == "行程单")
            {
                var travelInvoiceJsonString = SecondObj.ret;
                var tra = new TravelInvoice();

                tra.date = SecondObj.ret.Where(key => key.word_name == "date").FirstOrDefault().word;
                tra.fare = SecondObj.ret.Where(key => key.word_name == "fare").FirstOrDefault().word;
                tra.flight = SecondObj.ret.Where(key => key.word_name == "flight").FirstOrDefault().word;
                tra.starting_station = SecondObj.ret.Where(key => key.word_name == "starting_station").FirstOrDefault().word;
                tra.issued_date = SecondObj.ret.Where(key => key.word_name == "issued_date").FirstOrDefault().word;
                tra.other_tax = SecondObj.ret.Where(key => key.word_name == "other_tax").FirstOrDefault().word;
                tra.ticket_rates = SecondObj.ret.Where(key => key.word_name == "ticket_rates").FirstOrDefault().word;
                tra.name = SecondObj.ret.Where(key => key.word_name == "name").FirstOrDefault().word;
                tra.destination_station = SecondObj.ret.Where(key => key.word_name == "destination_station").FirstOrDefault().word;
                tra.fuel_surcharge = SecondObj.ret.Where(key => key.word_name == "fuel_surcharge").FirstOrDefault().word;
                tra.ticket_number = SecondObj.ret.Where(key => key.word_name == "ticket_number").FirstOrDefault().word;
                tra.dev_fund = SecondObj.ret.Where(key => key.word_name == "dev_fund").FirstOrDefault().word;

                tra.Invoice_Type = "行程单";

                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(tra);
            }
            #endregion

            return resultObjString;

        }
        private class JsonResult
        {

            public string error_code { get; set; }
            public data data { get; set; }
            public string error_msg { get; set; }

        }
        private class data
        {
            public List<reta> ret { get; set; }
            public string logId { get; set; }
        }
        private class reta
        {
            //public SecondObj SecondObj { get; set; }
            public List<SecondObj> ret { get; set; }
            public string templateName { get; set; }
        }
        private class SecondObj
        {
            //public List<LinesData> lines { get; set; }
            public string word_name { get; set; }
            public string word { get; set; }
        }

        //private class LinesData
        //{
        //    public string word_name { get; set; }
        //    public string word { get; set; }
        //}



        //private class ret
        //{
        //    public string word_name { get; set; }
        //    public string word { get; set; }
        //}

        //private class JsonResult
        //{
        //    public words_result words_result { get; set; }
        //    //public object words_result { get; set; }

        //}
        private class words_result
        {
            //public List<LineData> ret { get; set; }
            public string InvoiceNum { get; set; }
            public string SellerName { get; set; }
            public string SellerBank { get; set; }
            public string Checker { get; set; }
            public string NoteDrawer { get; set; }
            public string InvoiceDate { get; set; }
            public string PurchaserName { get; set; }
            public string InvoiceTypeOrg { get; set; }
            public string PurchaserBank { get; set; }
            public string Remarks { get; set; }
            public string Password { get; set; }
            public string SellerAddress { get; set; }
            public string PurchaserAddress { get; set; }
            public string InvoiceCode { get; set; }
            public string Payee { get; set; }
            public string PurchaserRegisterNum { get; set; }
            public string TotalAmount { get; set; }
            public string AmountInWords { get; set; }
            public string AmountInFiguers { get; set; }
            public string TotalTax { get; set; }
            public string InvoiceType { get; set; }
            public string SellerRegisterNum { get; set; }
            public string CheckCode { get; set; }

            public List<CommodityTaxRate> CommodityTaxRate { get; set; }
            public List<CommodityAmount> CommodityAmount { get; set; }
            public List<CommodityTax> CommodityTax { get; set; }
            public List<CommodityNum> CommodityNum { get; set; }
            public List<CommodityUnit> CommodityUnit { get; set; }
            public List<CommodityPrice> CommodityPrice { get; set; }
            public List<CommodityName> CommodityName { get; set; }



        }
        private class CommodityName
        {
            public string word { get; set; }
            public string row { get; set; }
        }
        private class CommodityPrice
        {
            public string word { get; set; }
            public string row { get; set; }
        }
        private class CommodityNum
        {
            public string word { get; set; }
            public string row { get; set; }
        }
        private class CommodityUnit
        {
            public string word { get; set; }
            public string row { get; set; }
        }
        private class CommodityTaxRate
        {
            public string word { get; set; }
            public string row { get; set; }
        }
        private class CommodityAmount
        {
            public string word { get; set; }
            public string row { get; set; }
        }
        private class CommodityTax
        {
            public string word { get; set; }
            public string row { get; set; }
        }
        //private class LineData
        //{
        //    public List<LinesData> ret { get; set; }
        //    public string templateName { get; set; }
        //}

        private class tokens
        {
            public string refresh_token { get; set; }
            public string expires_in { get; set; }
            public string session_key { get; set; }
            public string access_token { get; set; }
            public string scope { get; set; }
            public string session_secret { get; set; }
        }
    }
}
