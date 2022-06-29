using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using MagicBox.Models;
using MagicBox.Log;
using MagicBox.Common.WebApi;
using System.IO;
using System.Configuration;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 消息管理
    /// </summary>
    public class MessageRecordsManager : MasterData<MessageRecords>
    {
        /// <summary>
        /// 发送审批记录
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="OriginatorId"></param>
        /// <param name="TargetEntry"></param>
        /// <param name="ToUser"></param>
        /// <param name="ObjectType"></param>
        public static void SendApproveMessage(BusinessObjectParser parser, int OriginatorId, int? TargetEntry, int ToUser, string ObjectType)
        {
            var Subject = "审批";
            var user = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", OriginatorId);
            if (user == null)
            {
                throw new Exception("当前用户不存在！");
            }
            string Originator = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", OriginatorId).UserName;
            string BusinessObject = "审批请求";
            if (string.IsNullOrEmpty(ObjectType) == false)
            {
                BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", ObjectType).ObjectName;
            }
            string approveContent = "【" + Originator
                + "】新建一条【"
                + BusinessObject + "】；审批单据编码：<a class=\"businessObjectEvent\" data-bo=\""
                + "ApprovalNote:DocEntry:"
                + TargetEntry.ToString() + "\" href=\"#\">"
                + TargetEntry.ToString() + "</a>";
            string message = "<h4>您有一条审批需要处理；<span class=\"label label-danger\" data-bind=\"click:onMessage\">New</span></h4><h5>详细信息："
                + approveContent + "</h5>";

            SendMessage(parser, TargetEntry, null, ToUser, Subject, message);
        }

        /// <summary>
        /// 发送消息记录
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="TargetEntry"></param>
        /// <param name="FromUser"></param>
        /// <param name="ToUser"></param>
        /// <param name="Subject"></param>
        /// <param name="message"></param>
        public static void SendMessage(BusinessObjectParser parser, int? TargetEntry, int? FromUser, int ToUser, string Subject, string message)
        {
            try
            {
                #region write alert message quanue
                var am = new MessageRecords();
                am.TargetEntry = TargetEntry;
                am.From = FromUser;
                am.To = ToUser;
                am.Subject = Subject;
                am.Content = message;
                am.isRead = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                am.IsAction = Core.Data.Enumerator.emYesOrNo.No;
                am.MessageType = MagicBoxEnumerator.emMessageType.System;
                am.MessageDate = DateTime.Now;
                am.CreatorId = -1;
                am.CreateDate = DateTime.Now;
                var amSaveResult = parser.Save<IMessageRecords>(am);
                if (amSaveResult.ResultFlag == false) throw new Exception(amSaveResult.ResultMessage);
                #endregion

                //推送弹出消息
                SendInternalMessage(am.DocEntry, parser);
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 发送警报消息记录
        /// </summary>
        /// <param name="entity">外部发送消息的实体</param>
        public static void SendAlertMessage(SendMessageEntity entity, int currentUserId)
        {
            try
            {
                #region 接收人为空，则不给站内和微信推送消息
                if (entity.toUser != null)
                {
                    #region write alert message quanue
                    var mr = new MessageRecords();
                    mr.To = entity.toUser.Value;
                    mr.Subject = entity.subject;
                    mr.Content = entity.content;
                    mr.isRead = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    mr.MessageType = MagicBoxEnumerator.emMessageType.System;
                    mr.MessageDate = DateTime.Now;
                    mr.CreatorId = -1;
                    mr.CreateDate = DateTime.Now;
                    if (string.IsNullOrEmpty(entity.IsAction.ToString()))
                    {
                        mr.IsAction = Core.Data.Enumerator.emYesOrNo.No;
                    }
                    if (entity.IsAction == Core.Data.Enumerator.emYesOrNo.Yes)
                    {
                        mr.IsAction = Core.Data.Enumerator.emYesOrNo.Yes;
                        mr.ActionModel = entity.ActionModel;
                    }
                    mr.TargetEntry = entity.targetentry;

                    var parser = new BusinessObjectParser();
                    var amSaveResult = parser.Save<IMessageRecords>(mr);
                    if (amSaveResult.ResultFlag == false) throw new Exception(amSaveResult.ResultMessage);
                    #endregion

                    //推送站内消息
                    SendInternalMessage(mr.DocEntry, parser);

                    if (string.IsNullOrEmpty(entity.WechatCurrentDate) == false)
                    {
                        var user = UserManager.GetUser(currentUserId);
                        PushWechatManager.SendAlertMessageToWx(entity.toUser.Value, mr.DocEntry, entity.subject, entity.WechatCurrentDate, entity.content, user.CompanyId);
                    }
                }
                #endregion
                #region 发送邮件
                if (string.IsNullOrEmpty(entity.toMailAddress) == false)
                {
                    var email = new MagicBox.Common.Email();
                    if (entity.AddresserInfo == null)
                    {

                        email.Host = ConfigurationManager.AppSettings["emailServer"].ToString();
                        email.Port = Convert.ToInt32(ConfigurationManager.AppSettings["emailPort"].ToString());
                        email.MailAccount = ConfigurationManager.AppSettings["sendMail"].ToString();
                        email.MailPass = ConfigurationManager.AppSettings["sendMailPwd"].ToString();
                        email.isSsl = Convert.ToBoolean(ConfigurationManager.AppSettings["isSsl"].ToString());

                    }
                    else//SQL计算出来的
                    {
                        email.Host = entity.AddresserInfo.Host;
                        email.Port = entity.AddresserInfo.Port;
                        email.MailAccount = entity.AddresserInfo.MailAccount;
                        email.MailPass = entity.AddresserInfo.MailPass;
                        email.isSsl = entity.AddresserInfo.isSsl;
                    }
                    #region 邮件内容
                    var body = string.Empty;
                    if (string.IsNullOrEmpty(entity.content) == false)
                    {
                        body = entity.content + "<br><br>";
                    }

                    #region table
                    if (entity.dtForEmail != null)
                    {
                        //把表格转换成HTML二维表
                        body += $@"<table style='border-collapse: collapse;text-align: center;'>
                                    <thead>
                                    <tr style='border-collapse: collapse;margin: 0 auto;text-align: center;background-color:chocolate;border:1px solid black;'>";
                        #region columns
                        foreach (System.Data.DataColumn col in entity.dtForEmail.Columns)
                        {
                            body += $"<th style= 'width:100;border-right:1px solid black;'>{col.ColumnName}</th>";
                        }
                        #endregion
                        body += $@"</tr></thead><tbody>";
                        #region rows
                        foreach (System.Data.DataRow row in entity.dtForEmail.Rows)
                        {
                            body += "<tr style='border:1px solid black;'>";
                            foreach (System.Data.DataColumn col in entity.dtForEmail.Columns)
                            {
                                body += $"<td style='border-right:1px solid black;'>{row[col].ToString()}</td>";
                            }
                            body += "</tr>";
                        }
                        #endregion
                        body += $@"</tbody></table> <br><br><br>";
                    }
                    #endregion
                    #endregion

                    #region 邮件附件
                    IList<System.Net.Mail.Attachment> attachments = null;
                    if (entity.dtForEmail != null)
                    {
                        #region 附件
                        var excelStream = MagicBox.Common.Export.Excel.ExportToStream(entity.dtForEmail);
                        var attachment = new System.Net.Mail.Attachment(excelStream, entity.subject + ".xlsx", System.Net.Mime.MediaTypeNames.Application.Octet);
                        attachments = new List<System.Net.Mail.Attachment>();
                        attachments.Add(attachment);
                        #endregion
                    }
                    #endregion

                    body += "--------------------------------------";
                    body += "<br>";
                    body += "此邮件由系统自动发出请务回复，若有疑问请联系相关人员。";
                    email.SendAsync(entity.toMailAddress, entity.subject, body, true, attachments);
                    email.SendCompleted += Email_SendCompleted;
                }
                #endregion
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        private static void Email_SendCompleted(object sender, System.ComponentModel.AsyncCompletedEventArgs e)
        {
            try
            {
                if (e.Error != null) Logger.Writer(e.Error);
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 关闭未的消息记录
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="TargetEntry"></param>
        /// <param name="toUser"></param>
        public static void CloseMessageRecords(BusinessObjectParser parser, int TargetEntry, int toUser)
        {
            try
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "MessageType";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "S";
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "isRead";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "N";
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "TargetEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = TargetEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "To";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = toUser;

                var result = parser.Search<IMessageRecords>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                foreach (var am in result.BusinessObjects)
                {
                    am.isRead = Core.Data.Enumerator.emYesOrNo.Yes;
                    var saveResult = parser.Save<IMessageRecords>(am);
                    if (saveResult.ResultFlag == false) throw new Exception(result.ResultMessage);
                }
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 保存数据
        /// </summary>
        /// <param name="Entities"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<MessageRecords> Entities, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                var newUIEntities = new List<object>();
                foreach (var Entity in Entities)
                {
                    var result = SaveInApprove(Entity, currentUserId);
                    if (result.RecordCount < 1) throw new Exception(result.data.ToString());
                    newUIEntities.Add(result.data);
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = newUIEntities.Count,
                    data = newUIEntities
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }


        /// <summary>
        /// 按指定的警报记录发送信息
        /// </summary>
        /// <param name="DocEntry"></param>
        /// <param name="parser"></param>
        private static void SendInternalMessage(int DocEntry, BusinessObjectParser parser = null)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = DocEntry;
            if (parser == null) parser = new BusinessObjectParser();
            var result = parser.Search<IMessageRecords>(cri);
            foreach (var am in result.BusinessObjects)
            {
                #region 推送站内消息
                foreach (var ws in MagicBox.WebSocket.WebSocketUsers.Users.Where(key => key.userId == am.To.ToString()))
                {
                    if (ws != null)
                    {
                        ws.sendAsync(am.Content);
                    }
                }
                #endregion
            }
        }

        /// <summary>
        /// 获取在线人员
        /// </summary>
        /// <returns></returns>
        public static object GetOnlineUser(int currentUserId)
        {
            var OnlineUserList = new List<Object>();
            if (currentUserId == 1)
            {
                var OnlineUser = new
                {
                    Unique = 1,
                    UserId = "All",
                    UserName = "在线用户",
                    Avatar = "../../../Images/logo.png"
                };
                OnlineUserList.Add(OnlineUser);
            }
            var websockets = MagicBox.WebSocket.WebSocketUsers.Users.Where(key => key.userId != currentUserId.ToString());
            foreach (var websocket in websockets)
            {
                var OnlineUser = new
                {
                    Unique = websocket.unique,
                    UserId = websocket.userId,
                    UserName = websocket.userName,
                    Avatar = UserManager.GetUser(Convert.ToInt32(websocket.userId)).Avatar
                };
                if (OnlineUserList.Contains(OnlineUser) == false) OnlineUserList.Add(OnlineUser);
            }
            return OnlineUserList;
        }

        /// <summary>
        /// 获取未读信息的条数
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public static int GetUnreadMessageCounter(int currentUserId)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "MessageType";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "S";
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "isRead";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "N";
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "To";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = currentUserId;
            var parser = new BusinessObjectParser();
            return parser.SearchCounter<IMessageRecords>(cri);
        }
    }

    public class PushWechatManager
    {
        /// <summary>
        /// 获取微信的配置信息
        /// </summary>
        /// <returns></returns>
        private static Tuple<string, string, string, string, string> GetWechatConfig()
        {
            #region 小程序，公众号配置信息
            /// <summary>
            /// 公众号Id
            /// </summary>
            var appId = System.Configuration.ConfigurationManager.AppSettings["appId"];
            /// <summary>
            /// 公众号
            /// </summary>
            var appSecret = System.Configuration.ConfigurationManager.AppSettings["appSecret"];

            /// <summary>
            /// 小程序
            /// </summary>
            var appId_miniProgram = System.Configuration.ConfigurationManager.AppSettings["appId_MiniProgram"];
            /// <summary>
            /// 小程序
            /// </summary>
            var appSecret_miniProgram = System.Configuration.ConfigurationManager.AppSettings["appSecret_MiniProgram"];

            //微信使用的服务地址
            var WechatUrl = System.Configuration.ConfigurationManager.AppSettings["url"];

            #endregion
            return Tuple.Create(appId, appSecret, appId_miniProgram, appSecret_miniProgram, WechatUrl);
        }

        /// <summary>
        /// 获取模板
        /// </summary>
        /// <param name="templateFile"></param>
        /// <returns></returns>
        private static IWMTemplate GetTemplate(string template_id_short, string CompanyId)
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "template_id_short";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = template_id_short;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = CompanyId;
            var result = parser.Search<IWMTemplate>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return result.BusinessObjects.FirstOrDefault();
        }

        /// <summary>
        /// 替换成微信可以识别的换行符
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        private static string replace(string value)
        {
            return string.IsNullOrEmpty(value) ? null : value.Replace("\r\n", "\\r\\n").Replace("\n", "\\r\\n");
        }

        /// <summary>
        /// 推送审批消息
        /// </summary>
        /// <param name="sendUser">发送人</param>
        /// <param name="TargetEntry">审批记录号</param>
        /// <param name="RequestOrderNo">请求单据号</param>
        /// <param name="ToUser">发送人</param>
        /// <param name="subject">标题</param>
        /// <param name="RequestType">申请类型</param>
        /// <param name="templatejson">模板Id</param>
        /// <param name="Remark">备注信息</param>
        public static void SendApproveMessageToWx(string sendUser, int TargetEntry, string RequestOrderNo, int ToUser,
            string subject, string RequestType, string template_id, string companyId, string Remark = null)
        {
            var tuple = GetWechatConfig();
            var tempObj = GetTemplate(template_id, companyId);
            if (tempObj == null) throw new Exception("公众号的消息模板不存在，请登陆公众号进行设置");
            var user = UserManager.GetUser(ToUser, null);
            var json = tempObj.content.Replace("{WeChatOpenId}", user.WechatOpenID)
                .Replace("{template_id}", tempObj.template_id)
                .Replace("{url}", tuple.Item5)//模板跳转链接（海外帐号没有跳转能力）
                .Replace("{miniprogramAppId}", tuple.Item3)//跳小程序所需数据，不需跳小程序可不用传该数据
                .Replace("{DocEntry}", TargetEntry.ToString())
                .Replace("{first}", replace(subject))
                .Replace("{keyword1}", replace(RequestType))
                .Replace("{keyword2}", replace(RequestOrderNo))
                .Replace("{keyword3}", replace(sendUser))
                .Replace("{keyword4}", DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss.fff"))
                .Replace("{remark}", "\\r\\n" + replace(Remark) + "\\r\\n");

            var ac = MagicBox.WeChat.SDK.GetWeChatAccessToken(tuple.Item1, tuple.Item2);
            Logger.Writer(json);
            var wechatResult = MagicBox.WeChat.SDK.sendMessage(json, ac.access_token);
            Logger.Writer(wechatResult);
        }

        /// <summary>
        /// 推送审批结果消息
        /// </summary>
        /// <param name="TargetEntry">审批记录号</param>
        /// <param name="RequestOrderNo">申请单据号</param>
        /// <param name="Status">审批状态</param>
        /// <param name="RequestContents">申请内容</param>
        /// <param name="approveComments">审批意见</param>
        /// <param name="ToUser"></param>
        /// <param name="RequestType">请求类型</param>
        /// <param name="template_id">模板Id</param>
        /// <param name="subject"></param>
        /// <param name="Remark"></param>
        public static void SendApproveResultMessageToWx(
            int TargetEntry, string RequestOrderNo,
            string Status,
            string RequestContents, string approveComments,
            int ToUser, string RequestType,
            string template_id, string companyId, string subject, string Remark = null)
        {
            var tuple = GetWechatConfig();
            var tempObj = GetTemplate(template_id, companyId);
            if (tempObj == null) throw new Exception("公众号的消息模板不存在，请登陆公众号进行设置");
            var json = tempObj.content.Replace("{WeChatOpenId}", UserManager.GetUser(ToUser, null).WechatOpenID)
                .Replace("{template_id}", tempObj.template_id)
                .Replace("{url}", tuple.Item5)
                .Replace("{miniprogramAppId}", tuple.Item3)
                .Replace("{DocEntry}", TargetEntry.ToString())
                .Replace("{first}", replace(subject))//"您好，你有一个申请(XXX步)已完成审批"
                .Replace("{keyword1}", replace(RequestType + " - " + RequestOrderNo))//申请类型
                .Replace("{keyword2}", replace(RequestContents))//申请备注
                .Replace("{keyword3}", replace(Status))//审批结果
                .Replace("{keyword4}", replace(approveComments) + "\\r\\n\\r\\n\\r\\n\\r\\n")//审批备注
                .Replace("{keyword5}", DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss.fff"))
                .Replace("{remark}", replace(Remark));

            var ac = MagicBox.WeChat.SDK.GetWeChatAccessToken(tuple.Item1, tuple.Item2);
            Logger.Writer(json);
            var wechatResult = MagicBox.WeChat.SDK.sendMessage(json, ac.access_token);
            Logger.Writer(wechatResult);
        }

        /// <summary>
        /// 推送警报提醒消息
        /// </summary>
        /// <param name="ToUser">发送人</param>
        /// <param name="MessageRecordsEntry">消息记录的单据号</param>
        /// <param name="subject">标题</param>
        /// <param name="currentDate">内容项2</param>
        /// <param name="Content">内容</param>
        /// <param name="template_id">模板Id</param>
        /// <returns></returns>
        public static string SendAlertMessageToWx(int ToUser, int MessageRecordsEntry,
            string subject, string currentDate, string Content = null,
            string companyId = null, string template_id = "TM00541")
        {
            var tuple = GetWechatConfig();//获取微信配置信息
            var tempObj = GetTemplate(template_id, companyId);//获取模板信息
            if (tempObj == null) throw new Exception("公众号的消息模板不存在，请登陆公众号进行设置");
            var user = UserManager.GetUser(ToUser);//获取用户信息
            var json = tempObj.content.Replace("{WeChatOpenId}", user.WechatOpenID)
                .Replace("{template_id}", tempObj.template_id)
                .Replace("{url}", tuple.Item5)//模板跳转链接（海外帐号没有跳转能力）
                .Replace("{miniprogramAppId}", tuple.Item3)//跳小程序所需数据，不需跳小程序可不用传该数据
                .Replace("{DocEntry}", MessageRecordsEntry.ToString())
                .Replace("{first}", replace("尊敬的用户，您好\r\n此消息由系统自动发出，请您尽快处理以下内容"))
                .Replace("{keyword1}", replace(subject))
                .Replace("{keyword2}", replace(currentDate))
                .Replace("{remark}", "\\r\\n" + replace(Content) + "\\r\\n");

            var ac = MagicBox.WeChat.SDK.GetWeChatAccessToken(tuple.Item1, tuple.Item2);
            Logger.Writer(json);
            var wechatResult = MagicBox.WeChat.SDK.sendMessage(json, ac.access_token);
            Logger.Writer(wechatResult);
            return wechatResult;
        }

    }
}
