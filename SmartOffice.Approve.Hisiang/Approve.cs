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

        public override void Run(string BusinessType, string BusinessOrderNo, string ApproveStatus, Boolean last, string path, string Approver, string ApproveComments = null)
        {
            var frpUrl = AppSettings("frpUrl");
            var frpUser = AppSettings("frpUser");
            var frpPwd = AppSettings("frpPwd");
            ApproveComments = Utilities.ClearHtml(ApproveComments);
            Logger.Writer($"开始回调，业务单据【{BusinessOrderNo}】【{BusinessType}】");
            switch (BusinessType)
            {
                case "FRP-Payment":

                    if (MagicBox.Common.WebApi.WebApiMethod.Login(frpUrl + "/Token", frpUser, frpPwd))
                    {
                        var obj = new
                        {
                            DocSerialNo = BusinessOrderNo,
                            ApproveStatus = ApproveStatus,
                            ApproveComments = ApproveComments,
                            last = last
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
                case "FRP-Contract":

                    if (MagicBox.Common.WebApi.WebApiMethod.Login(frpUrl + "/Token", frpUser, frpPwd))
                    {
                        var obj = new
                        {
                            ContractNumber = BusinessOrderNo,
                            ApproveStatus = ApproveStatus,
                            ApproveComments = ApproveComments,
                            Approver = Approver,
                            last = last
                        };
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(frpUrl + "/api/Contract/Approve", json, "application/json", true);
                        Logger.Writer("请求地址：" + frpUrl + "/api/Contract/Approve\r\n请求内容：" + json + "\r\n返回结果：" + resultJson);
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
                case "FRP-ContractEvaluationContent":

                    if (MagicBox.Common.WebApi.WebApiMethod.Login(frpUrl + "/Token", frpUser, frpPwd))
                    {
                        var obj = new
                        {
                            ContractNumber = BusinessOrderNo,
                            ApproveStatus = ApproveStatus,
                            ApproveComments = ApproveComments,
                            Approver = Approver,
                            last = last
                        };
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(frpUrl + "/api/ContractEvaluationContent/Approve", json, "application/json", true);
                        Logger.Writer("请求地址：" + frpUrl + "/api/ContractEvaluationContent/Approve\r\n请求内容：" + json + "\r\n返回结果：" + resultJson);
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
                case "FRP-AccountsReceivableInvoice":

                    if (MagicBox.Common.WebApi.WebApiMethod.Login(frpUrl + "/Token", frpUser, frpPwd))
                    {
                        var obj = new
                        {
                            DocSerialNo = BusinessOrderNo,
                            ApproveStatus = ApproveStatus,
                            ApproveComments = ApproveComments
                        };
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(frpUrl + "/api/AccountsReceivableInvoice/Approve", json, "application/json", true);
                        Logger.Writer("请求地址：" + frpUrl + "/api/AccountsReceivableInvoice/Approve\r\n请求内容：" + json + "\r\n返回结果：" + resultJson);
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
                case "FRP-BusinessOrderSea":

                    if (MagicBox.Common.WebApi.WebApiMethod.Login(frpUrl + "/Token", frpUser, frpPwd))
                    {
                        var obj = new
                        {
                            DocSerialNo = BusinessOrderNo,
                            ApproveStatus = ApproveStatus,
                            ApproveComments = ApproveComments
                        };
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(frpUrl + "/api/BusinessOrderSea/Approve", json, "application/json", true);
                        Logger.Writer("请求地址：" + frpUrl + "/api/BusinessOrderSea/Approve\r\n请求内容：" + json + "\r\n返回结果：" + resultJson);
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
