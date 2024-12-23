using MagicBox.Common.WebApi;
using MagicBox.Log;
using MagicBox.Models;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Linq;
using System.Net;
using System.Text;
using System.Threading.Tasks;
using static MagicBox.MagicBoxEnumerator;

namespace SmartOffice.WindowsServices.Alert
{
    public class SendServices
    {
        internal static stateObj Send(object state)
        {

            var obj = state as stateObj;
            var alert = obj.alert;
            var db = MagicBox.Database.DatabaseFactory.CreateDatabase();
            if (alert.AlertType == emAlertType.Alert)
            {
                //Logger.Writer($"当前提醒任务为{alert.Code} {alert.Name}");
                #region 设置邮件地址
                if (alert.IsDynaEAddr == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    Logger.Writer($"邮件地址SQL:{alert.EmailAddress}");
                    var dtEAddr = db.ExecuteDataTable(alert.EmailAddress);
                    string EAddrs = "";
                    foreach (DataRow item in dtEAddr.Rows)
                    {
                        Logger.Writer($"语句执行后输出的邮箱地址:{ item[0].ToString()}");
                        EAddrs += item[0].ToString() + ",";
                    }
                    Logger.Writer($"拼接完之后的邮箱地址:{ EAddrs}");
                    alert.EmailAddress = EAddrs.Remove(EAddrs.Length - 1);
                    alert.IsDynaEAddr = MagicBox.Core.Data.Enumerator.emYesOrNo.No;//修改内存里面的对象信息，不然再循环一次的时候就把已经算出来的邮件地址当SQL执行了
                    //Logger.Writer($"邮件地址：{alert.EmailAddress}");
                }
                #endregion
                #region 动态发件人信息
                AddresserInfo addresser = null;
                if (alert.IsDynaEAddrInfo == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    var dtEAddrInfo = db.ExecuteDataTable(alert.EAddrInfoSQL);

                    if (!dtEAddrInfo.Columns.Contains("Host")) { throw new Exception("发件人SQL缺少Host信息！"); }
                    if (!dtEAddrInfo.Columns.Contains("Port")) { throw new Exception("发件人SQL缺少Port信息！"); }
                    if (!dtEAddrInfo.Columns.Contains("MailAccount")) { throw new Exception("发件人SQL缺少MailAccount信息！"); }
                    if (!dtEAddrInfo.Columns.Contains("MailPass")) { throw new Exception("发件人SQL缺少MailPass信息！"); }

                    addresser = new AddresserInfo();
                    addresser.Host = dtEAddrInfo.Rows[0]["Host"].ToString();
                    addresser.Port = int.Parse(dtEAddrInfo.Rows[0]["Port"].ToString());
                    addresser.MailAccount = dtEAddrInfo.Rows[0]["MailAccount"].ToString();
                    addresser.MailPass = dtEAddrInfo.Rows[0]["MailPass"].ToString();
                    if (dtEAddrInfo.Columns.Contains("isSsl"))
                    {
                        if (dtEAddrInfo.Rows[0]["MailPass"] != null)
                        {
                            addresser.isSsl = Convert.ToBoolean(dtEAddrInfo.Rows[0]["isSsl"]);
                        }
                    }
                }
                #endregion
                #region 需要提醒内容
                if (alert.ShowType == emShowType.Matrix)
                {
                    //Logger.Writer($"当前提醒任务为{alert.Code} {alert.Name} \r\n 邮件内容SQL:{alert.QueryString}");
                    var dtAttachment = db.ExecuteDataTable(alert.QueryString);
                    if (dtAttachment.Rows.Count > 0)
                    {
                        var emailContent = string.Empty;
                        if (string.IsNullOrEmpty(alert.EmailContent) == false)
                        {
                            emailContent = db.ExecuteScalar(alert.EmailContent).ToString();
                        }
                        switch (alert.AlertUserType)
                        {
                            case emAlertUserType.ByMatrix:
                                #region 按表格内容发送邮件文件内容
                                sendMessage(alert.Name, emailContent, dtAttachment, alert.ColNameForUser, alert.ColNameForContent, alert.ColNameForEmail);
                                #endregion
                                break;
                            case emAlertUserType.BySpecify:
                                #region 按指定人员发送表格数据
                                //在站内消息和微信都显示一个合计数据，邮件显示明细数据
                                var content = $"您有【{dtAttachment.Rows.Count.ToString()}】条数据未处理，请及时登陆进行进行操作处理。";
                                sendMessage(alert.AlertLines, alert.Name, emailContent + content, dtAttachment);
                                #endregion
                                break;
                            case emAlertUserType.ByEmail:
                                #region 给指定邮箱发邮件文本或表格
                                //显示查询语句详细内容
                                sendMessage(alert.EmailAddress, alert.Name, emailContent, dtAttachment,addresser);
                                #endregion
                                break;
                            case emAlertUserType.ByMatrixSendWeChat:
                                #region 按表格内容发送微信
                                sendMessage(alert.Name, dtAttachment, alert.ColNameForUser, alert.ColNameForContent);
                                #endregion
                                break;
                        }
                    }
                }
                else
                {
                    #region 按文本内容显示
                    var content = string.Empty;
                    content += db.ExecuteScalar(alert.EmailContent).ToString();
                    if (string.IsNullOrEmpty(alert.QueryString) == false) content += db.ExecuteScalar(alert.QueryString).ToString();
                    if (content != null)
                    {
                        switch (alert.AlertUserType)
                        {
                            case emAlertUserType.BySpecify:
                                #region 按指定人员 
                                sendMessage(alert.AlertLines, alert.Name, content);
                                #endregion
                                break;
                            case emAlertUserType.ByEmail:
                                #region 按指定邮箱发送邮件                                      
                                sendMessage(alert.EmailAddress, alert.Name, content);
                                #endregion
                                break;
                        }
                    }
                    #endregion
                }
                #endregion
            }
            else
            {
                #region 无需提醒，只需执行即可
                var result = db.ExecuteScalar(alert.QueryString);
                #endregion
            }
            return obj;
        }

        #region 发送消息

        /// <summary>
        /// 按指定人员发送文本消息内容
        /// </summary>
        /// <param name="alertLines"></param>
        /// <param name="subject"></param>
        /// <param name="content"></param>
        private static void sendMessage(IAlertLines alertLines, string subject, string content, DataTable dt = null)
        {
            var oaURL = ConfigurationManager.AppSettings["SOUrl"];
            var oaUser = ConfigurationManager.AppSettings["SOUser"];
            var oaPwd = ConfigurationManager.AppSettings["SOPwd"];
            var headers = new WebHeaderCollection();
            headers.Add("Authorization", "Basic bWFnaWM6MTIzNA==");
            if (WebApiMethod.Login(oaURL + "/Token", oaUser, oaPwd, headers))
            {
                foreach (var line in alertLines)
                {
                    try
                    {
                        var entity = new SendMessageEntity
                        {
                            toUser = line.UserId,
                            subject = subject,
                            content = content,
                            WechatCurrentDate = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss.fff"),
                            toMailAddress = line.isEmail == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes ? line.EmailAddress : null,
                            dtForEmail = dt
                        };
                        SendToSO(oaURL, entity);
                    }
                    catch (Exception ex)
                    {
                        Logger.Writer($"给【{line.UserName}】推送内容时发生错误：{ex.Message}");
                    }
                }
            }
        }

        /// <summary>
        /// 根据表格数据发送文本消息
        /// </summary>
        /// <param name="subject"></param>
        /// <param name="dt"></param>
        /// <param name="colNameForUserId"></param>
        /// <param name="colNameForContent"></param>
        private static void sendMessage(string subject, string content, DataTable dt, string colNameForUserId, string colNameForContent, string colNameForEmail)
        {
            var oaURL = ConfigurationManager.AppSettings["SOUrl"];
            var oaUser = ConfigurationManager.AppSettings["SOUser"];
            var oaPwd = ConfigurationManager.AppSettings["SOPwd"];
            var headers = new WebHeaderCollection();
            headers.Add("Authorization", "Basic bWFnaWM6MTIzNA==");
            if (WebApiMethod.Login(oaURL + "/Token", oaUser, oaPwd, headers))
            {

                foreach (DataRow row in dt.Rows)
                {
                    try
                    {
                        var entity = new SendMessageEntity
                        {
                            toUser = Convert.ToInt32(row[colNameForUserId].ToString()),
                            subject = subject,
                            content = content + row[colNameForContent].ToString(),
                            WechatCurrentDate = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss.fff"),
                            toMailAddress = colNameForEmail == null ? null : row[colNameForEmail].ToString()
                        };
                        SendToSO(oaURL, entity);
                    }
                    catch (Exception ex)
                    {
                        Logger.Writer($"给【{row[colNameForUserId].ToString()}】推送内容时发生错误：{ex.Message}");
                    }
                }
            }
        }

        /// <summary>
        /// 根据表格数据发送文本消息
        /// </summary>
        /// <param name="subject"></param>
        /// <param name="dt"></param>
        /// <param name="colNameForUserId"></param>
        /// <param name="colNameForContent"></param>
        private static void sendMessage(string subject, DataTable dt, string colNameForUserId, string colNameForContent)
        {
            var oaURL = ConfigurationManager.AppSettings["SOUrl"];
            var oaUser = ConfigurationManager.AppSettings["SOUser"];
            var oaPwd = ConfigurationManager.AppSettings["SOPwd"];
            var headers = new WebHeaderCollection();
            headers.Add("Authorization", "Basic bWFnaWM6MTIzNA==");
            if (WebApiMethod.Login(oaURL + "/Token", oaUser, oaPwd, headers))
            {

                foreach (DataRow row in dt.Rows)
                {
                    try
                    {
                        var entity = new SendMessageEntity
                        {
                            toUser = Convert.ToInt32(row[colNameForUserId].ToString()),
                            subject = subject,
                            content = row[colNameForContent].ToString(),
                            WechatCurrentDate = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss.fff")
                        };
                        SendToSO(oaURL, entity);
                    }
                    catch (Exception ex)
                    {
                        Logger.Writer($"给【{row[colNameForUserId].ToString()}】推送内容时发生错误：{ex.Message}");
                    }
                }
            }
        }

        /// <summary>
        /// 按指邮箱地址发送消息内容
        /// </summary>
        /// <param name="alertLines"></param>
        /// <param name="subject"></param>
        /// <param name="content"></param>
        private static void sendMessage(string emailAddress, string subject, string content)
        {
            var oaURL = ConfigurationManager.AppSettings["SOUrl"];
            var oaUser = ConfigurationManager.AppSettings["SOUser"];
            var oaPwd = ConfigurationManager.AppSettings["SOPwd"];
            var headers = new WebHeaderCollection();
            headers.Add("Authorization", "Basic bWFnaWM6MTIzNA==");
            if (WebApiMethod.Login(oaURL + "/Token", oaUser, oaPwd, headers))
            {
                var entity = new SendMessageEntity
                {
                    subject = subject,
                    content = content,
                    toMailAddress = emailAddress
                };
                SendToSO(oaURL, entity);
            }
        }

        /// <summary>
        /// 按指邮箱地址发送消息内容
        /// </summary>
        /// <param name="emailAddress"></param>
        /// <param name="subject"></param>
        /// <param name="content"></param>
        /// <param name="dtAttachment"></param>
        /// <param name="addrinfo">发件人信息</param>
        private static void sendMessage(string emailAddress, string subject, string content, DataTable dtAttachment,AddresserInfo addrinfo = null)
        {
            var oaURL = ConfigurationManager.AppSettings["SOUrl"];
            var oaUser = ConfigurationManager.AppSettings["SOUser"];
            var oaPwd = ConfigurationManager.AppSettings["SOPwd"];
            var headers = new WebHeaderCollection();
            headers.Add("Authorization", "Basic bWFnaWM6MTIzNA==");
            if (WebApiMethod.Login(oaURL + "/Token", oaUser, oaPwd, headers))
            {
                var entity = new SendMessageEntity
                {
                    subject = subject,
                    toMailAddress = emailAddress,
                    content = content,
                    dtForEmail = dtAttachment,
                    AddresserInfo = addrinfo
                };
                SendToSO(oaURL, entity);
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="SOUrl"></param>
        /// <param name="entity"></param>
        private static void SendToSO(string SOUrl, SendMessageEntity entity)
        {
            var requestJson = JsonConvert.SerializeObject(entity);
            Logger.Writer($"===============================================================\r\n推送内容：\r\n" + requestJson);
            var resultJson = WebApiMethod.PostMethod(SOUrl + "/api/MessageRecords/SendAlertMessage", requestJson, "application/json", true);
            Logger.Writer($"OA操作结果\r\n{resultJson}\r\n===============================================================");

            var result = JsonConvert.DeserializeObject<WebApiResponse>(resultJson);
            if (result.RecordCount <= 0)
            {
                throw new Exception(result.data.ToString());
            }
        }
        #endregion

    }
}
