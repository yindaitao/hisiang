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
                        var nvlist = new System.Collections.Specialized.NameValueCollection();
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        nvlist.Add("flowEntity", json);
                        Logger.Writer("传出的内容" + nvlist);
                        Logger.Writer("文件路径"+ filename);
                        //var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(gsUrl + "/api/Contract/Approve", json, "application/json", true);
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

    }

}
