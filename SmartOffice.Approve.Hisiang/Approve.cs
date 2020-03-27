using MagicBox.Log;
using SmartOffice.ExternalApproveServices;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.Approve.Hisiang
{
    public class Approve : ApproveService
    {

        public override void Run(string BusinessType, string BusinessOrderNo, string ApproveStatus)
         {
            var frpUrl = AppSettings("frpUrl");
            var frpUser = AppSettings("frpUser");
            var frpPwd = AppSettings("frpPwd");
            if (BusinessType== "FRP-BusinessPartner") {
                Logger.Writer("输出内容：" + BusinessType + "==FRP-BusinessPartner"+"&&&&&&&&&frp路径："+ frpUrl+"用户名："+ frpUser+"密码："+ frpPwd);
            }
            switch (BusinessType)
            {
                case "FRP-Payment":

                    if (MagicBox.Common.WebApi.WebApiMethod.Login(frpUrl + "/Token", frpUser, frpPwd))
                    {
                        var obj = new
                        {
                            DocSerialNo = BusinessOrderNo,
                            ApproveStatus = ApproveStatus
                        };
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(frpUrl + "/api/PaymentRequest/Approve", json, "application/json", true);
                        Logger.Writer("请求地址：" + frpUrl + "/api/PaymentRequest/Approve\r\n请求内容：" + json + "\r\n返回结果：" + resultJson);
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

                case "PrePayment":

                    if (MagicBox.Common.WebApi.WebApiMethod.Login(frpUrl + "/Token", frpUser, frpPwd))
                    {
                        var obj = new
                        {
                            DocSerialNo = BusinessOrderNo,
                            ApproveStatus = ApproveStatus
                        };
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(frpUrl + "/api/PrePayment/Approve", json, "application/json", true);
                        Logger.Writer("请求地址：" + frpUrl + "/api/PrePayment/Approve\r\n请求内容：" + json + "\r\n返回结果：" + resultJson);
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
                case "FRP-BusinessPartner":
                    Logger.Writer("进入caseFRP-BusinessPartner");
                    if (MagicBox.Common.WebApi.WebApiMethod.Login(frpUrl + "/Token", frpUser, frpPwd))
                    {
                        var obj = new
                        {
                            DocSerialNo = BusinessOrderNo,
                            ApproveStatus = ApproveStatus
                        };
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(frpUrl + "/api/BusinessPartner/BusinessPartnerActivate", json, "application/json", true);
                        Logger.Writer("请求地址：" + frpUrl + "/api/BusinessPartner/BusinessPartnerActivate\r\n请求内容：" + json + "\r\n返回结果：" + resultJson);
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
                    default:
                    break;



            }
        }

    }

}
