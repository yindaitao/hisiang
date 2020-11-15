using MagicBox.Log;
using SmartOffice.ExternalApproveServices;
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.IO;
using System.Linq;
using System.Net;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.Approve.Gushan
{
    public class Approve : ApproveService
    {
        public override void Run(string BusinessType, string BusinessOrderNo, string ApproveStatus,Boolean last, string path, string Approver = null, string ApprovalComments = null)
        {
            var gsUrl = AppSettings("gsUrl");
            var gsUser = AppSettings("gsUser");
            var gsPwd = AppSettings("gsPwd");

            switch (BusinessType)
            {
                case "GuShan-Contract":

                    if (MagicBox.Common.WebApi.WebApiMethod.Login(gsUrl + "/Token", gsUser, gsPwd))
                    {
                        
                        //string path = ((MemoryStream)fileStream).Name;
                        var obj = new
                        {
                            DocSerialNo = BusinessOrderNo,
                            ApproveStatus = ApproveStatus,
                            ApprovalComments = ApprovalComments
                        };
                        var filename = path;
                        var nvlist = new System.Collections.Specialized.NameValueCollection();
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        nvlist.Add("flowEntity", json);
                        var resultJson = string.Empty;
                        //var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(gsUrl + "/api/Contract/Approve", json, "application/json", true);
                        if (filename != null)
                        {
                            resultJson = UploadFiles(gsUrl + "/api/Contract/Approve", filename, nvlist, MagicBox.Common.WebApi.WebApiMethod.Config.Cookie);
                            Logger.Writer("请求地址：" + gsUrl + "/api/Contract/Approve\r\n请求内容：" + nvlist + json + "\r\n返回结果：" + resultJson);
                        }
                        else 
                        {
                            resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(gsUrl + "/api/Contract/ApproveWithOutAtt", json, "application/json", true);
                            Logger.Writer("请求地址：" + gsUrl + "/api/Contract/Approve\r\n请求内容：" + json + "\r\n返回结果：" + resultJson);
                        }
                        
                        try
                        {
                            var result = Newtonsoft.Json.JsonConvert.DeserializeObject<resultClass>(resultJson);
                            if (result.RecordCount <= 0)
                            {
                                throw new Exception(result.data.ToString());
                            }
                        }
                        catch
                        {
                            throw new Exception(resultJson);
                        }
                    }

                    break;


            }
        }


        /// <summary>
        /// 上传文件
        /// </summary>
        /// <param name="url"></param>
        /// <param name="fileName"></param>
        /// <param name="formFields"></param>
        /// <param name="isCookie"></param>
        /// <returns></returns>
        public static string UploadFiles(string url, string fileName, NameValueCollection formFields = null, string Cookie = null)
        {
            try
            {
                var request = (HttpWebRequest)WebRequest.Create(url);
                var boundary = "----------------------------" + DateTime.Now.Ticks.ToString("x");
                request.ContentType = "multipart/form-data; boundary=" + boundary;
                request.Method = "POST";
                request.Timeout = 60000000;
                request.KeepAlive = true;
                if (Cookie != null) request.Headers.Add("Cookie", Cookie);

                var stream = new System.IO.MemoryStream();
                #region 文件类型
                if (formFields != null)
                {
                    string formdataTemplate = "\r\n--" + boundary + "\r\nContent-Disposition: form-data; name=\"{0}\"\r\n\r\n{1}";
                    foreach (string key in formFields.Keys)
                    {
                        string formitem = string.Format(formdataTemplate, key, formFields[key]);
                        byte[] formitembytes = System.Text.Encoding.UTF8.GetBytes(formitem);
                        stream.Write(formitembytes, 0, formitembytes.Length);
                    }
                }
                #endregion

                var boundarybytes = System.Text.Encoding.ASCII.GetBytes("\r\n--" + boundary + "\r\n");
                stream.Write(boundarybytes, 0, boundarybytes.Length);

                var header = $"Content-Disposition: form-data; name=\"uplTheFile\"; filename=\"{fileName}\"\r\nContent-Type: application/octet-stream\r\n\r\n";
                var headerbytes = System.Text.Encoding.UTF8.GetBytes(header);
                stream.Write(headerbytes, 0, headerbytes.Length);

                using (var fs = new FileStream(fileName, FileMode.Open, FileAccess.Read))
                {
                    fs.CopyTo(stream);
                }
                var endBoundaryBytes = System.Text.Encoding.ASCII.GetBytes("\r\n--" + boundary + "--");
                stream.Write(endBoundaryBytes, 0, endBoundaryBytes.Length);
                request.ContentLength = stream.Length;

                using (Stream requestStream = request.GetRequestStream())
                {
                    stream.Position = 0;
                    byte[] tempBuffer = new byte[stream.Length];
                    stream.Read(tempBuffer, 0, tempBuffer.Length);
                    stream.Close();
                    requestStream.Write(tempBuffer, 0, tempBuffer.Length);
                }

                using (var response = request.GetResponse())
                {
                    Stream stream2 = response.GetResponseStream();
                    StreamReader reader2 = new StreamReader(stream2, Encoding.UTF8);
                    return reader2.ReadToEnd();
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }


        /// <summary>
        /// Http上传文件
        /// </summary>
        public static string HttpUploadFile(string url, string path)
        {
            // 设置参数
            System.Net.HttpWebRequest request = System.Net.WebRequest.Create(url) as System.Net.HttpWebRequest;
            System.Net.CookieContainer cookieContainer = new System.Net.CookieContainer();
            request.CookieContainer = cookieContainer;
            request.AllowAutoRedirect = true;
            request.Method = "POST";
            string boundary = DateTime.Now.Ticks.ToString("X"); // 随机分隔线
            request.ContentType = "multipart/form-data;charset=utf-8;boundary=" + boundary;
            byte[] itemBoundaryBytes = Encoding.UTF8.GetBytes("\r\n--" + boundary + "\r\n");
            byte[] endBoundaryBytes = Encoding.UTF8.GetBytes("\r\n--" + boundary + "--\r\n");
            int pos = path.LastIndexOf("\\");
            string fileName = path.Substring(pos + 1);

            //请求头部信息
            StringBuilder sbHeader = new StringBuilder(string.Format("Content-Disposition:form-data;name=\"file\";filename=\"{0}\"\r\nContent-Type:application/octet-stream\r\n\r\n", fileName));
            byte[] postHeaderBytes = Encoding.UTF8.GetBytes(sbHeader.ToString());

            FileStream fs = new FileStream(path, FileMode.Open, FileAccess.Read);
            byte[] bArr = new byte[fs.Length];
            fs.Read(bArr, 0, bArr.Length);
            fs.Close();

            Stream postStream = request.GetRequestStream();
            postStream.Write(itemBoundaryBytes, 0, itemBoundaryBytes.Length);
            postStream.Write(postHeaderBytes, 0, postHeaderBytes.Length);
            postStream.Write(bArr, 0, bArr.Length);
            postStream.Write(endBoundaryBytes, 0, endBoundaryBytes.Length);
            postStream.Close();

            //发送请求并获取相应回应数据
            System.Net.HttpWebResponse response = request.GetResponse() as System.Net.HttpWebResponse;
            //直到request.GetResponse()程序才开始向目标网页发送Post请求
            Stream instream = response.GetResponseStream();
            StreamReader sr = new StreamReader(instream, Encoding.UTF8);
            //返回结果网页（html）代码
            string content = sr.ReadToEnd();
            return content;
        }
    }

}
