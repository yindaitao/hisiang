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
                inv.InvoiceCode = getValue(SecondObj, "InvoiceCode");
                inv.InvoiceNo = getValue(SecondObj, "InvoiceNum");
                inv.InvoiceDate = getValue(SecondObj, "InvoiceDate");
                inv.CheckCode = getValue(SecondObj, "CheckCode");

                inv.Amount = getValue(SecondObj, "AmountInFiguers");
                inv.AmountZH = getValue(SecondObj, "AmountInWords");

                inv.AmountVat = getValue(SecondObj, "TotalTax");

                inv.Vat = getValue(SecondObj, "TotalAmount");

                inv.VendorName = getValue(SecondObj, "PurchaserName");

                inv.VendorTaxNo = getValue(SecondObj, "PurchaserRegisterNum");

                inv.VendorAdd = getValue(SecondObj, "PurchaserAddress");

                inv.VendorBank = getValue(SecondObj, "PurchaserBank");

                inv.SaleName = getValue(SecondObj, "SellerName");

                inv.SaleTaxNo = getValue(SecondObj, "SellerRegisterNum");

                inv.SaleAdd = getValue(SecondObj, "SellerAddress");

                inv.SaleBank = getValue(SecondObj, "SellerBank");


                inv.InvoiceDetail = new List<InvoiceDetail>();

                //没有联次
                //inv.PeperNo = getValue( SecondObj,"SellerRegisterNum");

                inv.InvoiceType = getValue(SecondObj, "InvoiceType");

                //inv.InvoiceDetail = getValue( SecondObj,"SellerRegisterNum");

                inv.InvoiceDetail.Add(new InvoiceDetail
                {

                    Item = getValue(invJsonString, "CommodityName#1#1"),
                    Unit = getValue(invJsonString, "CommodityUnit#1#1"),
                    Qty = getValue(invJsonString, "CommodityNum#1#1"),
                    Price = getValue(invJsonString, "CommodityPrice#1#1"),
                    Amount = getValue(invJsonString, "CommodityAmount#1#1"),
                    VatRate = getValue(invJsonString, "CommodityTaxRate#1#1"),
                    Vat = getValue(invJsonString, "CommodityTax#1#1"),
                });

                inv.Invoice_Type = "增值税发票";
                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(inv);
            }
            if (SecondObj.templateName == "卷票")
            {

                var rollJsonString = SecondObj.ret;
                var roll = new RollTicket();
                roll.TotalTax = getValue(SecondObj, "TotalTax");
                roll.InvoiceCode = getValue(SecondObj, "InvoiceCode");
                roll.InvoiceDate = getValue(SecondObj, "InvoiceDate");
                roll.CommodityName = getValue(SecondObj, "CommodityName");
                roll.InvoiceNum = getValue(SecondObj, "InvoiceNum");
                roll.InvoiceType = getValue(SecondObj, "InvoiceType");

                roll.Invoice_Type = "卷票";

                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(roll);
            }
            if (SecondObj.templateName == "火车票")
            {
                var TrainJsonString = SecondObj.ret;
                var tra = new Train();

                tra.StartPlace = getValue(SecondObj, "starting_station");
                tra.EndPlace = getValue(SecondObj, "destination_station");
                tra.TrainNumber = getValue(SecondObj, "train_num");
                tra.Date = getValue(SecondObj, "date");
                tra.SeatNo = getValue(SecondObj, "seat_num");
                tra.Amount = getValue(SecondObj, "ticket_rates");
                tra.SeatType = getValue(SecondObj, "seat_category");
                tra.Person = getValue(SecondObj, "name");
                tra.TicketNo = getValue(SecondObj, "ticket_num");

                tra.Invoice_Type = "火车票";

                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(tra);
            }
            if (SecondObj.templateName == "定额发票")
            {
                var QuoInvoiceJsonString = SecondObj.ret;
                var quo = new QuotaInvoice();

                quo.invoice_code = getValue(SecondObj, "invoice_code");
                quo.invoice_rate = getValue(SecondObj, "invoice_rate");
                quo.invoice_number = getValue(SecondObj, "invoice_number");
                quo.avg_score = getValue(SecondObj, "avg_score");

                quo.Invoice_Type = "定额发票";

                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(quo);
            }
            if (SecondObj.templateName == "出租车发票")
            {
                var TaxiInvoiceJsonString = SecondObj.ret;
                var tax = new TaxiInvoice();

                tax.TotalFare = getValue(SecondObj, "TotalFare");
                tax.TaxiNum = getValue(SecondObj, "TaxiNum");
                tax.InvoiceCode = getValue(SecondObj, "InvoiceCode");
                tax.Time = getValue(SecondObj, "Time");
                tax.FuelOilSurcharge = getValue(SecondObj, "FuelOilSurcharge");
                tax.Date = getValue(SecondObj, "Date");
                tax.Fare = getValue(SecondObj, "Fare");
                tax.InvoiceNum = getValue(SecondObj, "InvoiceNum");
                tax.CallServiceSurcharge = getValue(SecondObj, "CallServiceSurcharge");

                tax.Invoice_Type = "出租车发票";

                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(tax);
            }
            if (SecondObj.templateName == "行程单")
            {
                var travelInvoiceJsonString = SecondObj.ret;
                var tra = new TravelInvoice();

                tra.date = getValue(SecondObj, "date");
                tra.fare = getValue(SecondObj, "fare");
                tra.flight = getValue(SecondObj, "flight");
                tra.starting_station = getValue(SecondObj, "starting_station");
                tra.issued_date = getValue(SecondObj, "issued_date");
                tra.other_tax = getValue(SecondObj, "other_tax");
                tra.ticket_rates = getValue(SecondObj, "ticket_rates");
                tra.name = getValue(SecondObj, "name");
                tra.destination_station = getValue(SecondObj, "destination_station");
                tra.fuel_surcharge = getValue(SecondObj, "fuel_surcharge");
                tra.ticket_number = getValue(SecondObj, "ticket_number");
                tra.dev_fund = getValue(SecondObj, "dev_fund");

                tra.Invoice_Type = "行程单";

                resultObjString = Newtonsoft.Json.JsonConvert.SerializeObject(tra);
            }
            #endregion

            return resultObjString;
        }

        private static string getValue(List<SecondObj> invJsonString, string name)
        {
            var obj = invJsonString.Where(key => key.word_name == name).FirstOrDefault();
            if (obj == null)
                return "";
            else
                return obj.word;
        }

        private static string getValue(reta secondObj, string name)
        {
            if (secondObj.ret == null) return "";
            var obj = secondObj.ret.Where(key => key.word_name == name).FirstOrDefault();
            if (obj == null)
                return "";
            else
                return obj.word;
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
