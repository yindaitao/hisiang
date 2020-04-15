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

        public override void Run(string BusinessType, string BusinessOrderNo, string ApproveStatus, string ApprovalComments, Stream fileStream)
        {
            var gsUrl = AppSettings("gsUrl");
            var gsUser = AppSettings("gsUser");
            var gsPwd = AppSettings("gsPwd");

            switch (BusinessType)
            {
                case "GuShan-Contract":

                    if (MagicBox.Common.WebApi.WebApiMethod.Login(gsUrl + "/Token", gsUser, gsPwd))
                    {
                        var obj = new
                        {
                            DocSerialNo = BusinessOrderNo,
                            ApproveStatus = ApproveStatus,
                            ApprovalComments= ApprovalComments,
                            filename= fileStream
                        };
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        Logger.Writer("传出的内容"+ json);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(gsUrl + "/api/Contract/Approve", json, "application/json", true);
                        
                        Logger.Writer("请求地址：" + gsUrl + "/api/Contract/Approve\r\n请求内容：" + json + "\r\n返回结果：" + resultJson);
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
