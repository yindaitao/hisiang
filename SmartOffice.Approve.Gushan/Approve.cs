using MagicBox.Log;
using SmartOffice.ExternalApproveServices;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.Approve.Gushan
{
    public class Approve : ApproveService
    {

        public override void Run(string BusinessType, string BusinessOrderNo, string ApproveStatus, string ApprovalComments, string path)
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
                        filename = @"D:\测试文件.txt";
                        var nvlist = new System.Collections.Specialized.NameValueCollection();
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        nvlist.Add("flowEntity", json);
                        Logger.Writer("传出的内容" + nvlist);
                        Logger.Writer("文件路径"+ filename);
                        ///var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(gsUrl + "/api/Contract/Approve", json, "application/json", true);
                        HttpUploadFile(gsUrl + "/api/Contract/Approve", filename);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.UploadFiles(gsUrl + "/api/Contract/Approve", filename, nvlist, true);
                        Logger.Writer("请求地址：" + gsUrl + "/api/Contract/Approve\r\n请求内容：" + nvlist+ json + "\r\n返回结果：" + resultJson);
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
