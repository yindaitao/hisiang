using MagicBox.Core;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using MagicBox.Models;
using SmartOffice.BusinessLogic.Common;
using MagicBox.Log;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 消息管理
    /// </summary>
    public static class MessageManager
    {

        /// <summary>
        /// 按指定的警报记录发送信息
        /// </summary>
        /// <param name="DocEntry"></param>
        /// <param name="parser"></param>
        public static void SendMessage(int DocEntry, BusinessObjectParser parser = null)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = DocEntry;
            if (parser == null) parser = new BusinessObjectParser();
            var result = parser.Search<IAlertMessage>(cri);
            foreach (var am in result.BusinessObjects)
            {
                #region 推送站内消息
                var ws = MagicBox.WebSocket.WebSocketUsers.Users.Where(key => key.userId == am.To.ToString()).FirstOrDefault();
                if (ws != null)
                {
                    ws.sendAsync(am.Content);
                }
                #endregion
                #region 推送小程序消息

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
            var websockets = MagicBox.WebSocket.WebSocketUsers.Users.Where(key => key.userId != currentUserId.ToString());
            foreach (var websocket in websockets)
            {
                var OnlineUser = new
                {
                    UserId = websocket.userId,
                    UserName = websocket.userName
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
            return parser.SearchCounter<IAlertMessage>(cri);
        }
    }

    public class AlertMessageManager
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
                var am = new AlertMessage();
                am.TargetEntry = TargetEntry;
                am.From = FromUser;
                am.To = ToUser;
                am.Subject = Subject;
                am.Content = message;
                am.isRead = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                am.MessageType = MagicBoxEnumerator.emMessageType.System;
                am.MessageDate = DateTime.Now;
                am.CreatorId = -1;
                am.CreateDate = DateTime.Now;
                var amSaveResult = parser.Save<IAlertMessage>(am);
                if (amSaveResult.ResultFlag == false) throw new Exception(amSaveResult.ResultMessage);
                #endregion

                //推送弹出消息
                MessageManager.SendMessage(am.DocEntry, parser);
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
        public static void CloseAlertMessage(BusinessObjectParser parser, int TargetEntry, int toUser)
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

                var result = parser.Search<IAlertMessage>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                foreach (var am in result.BusinessObjects)
                {
                    am.isRead = Core.Data.Enumerator.emYesOrNo.Yes;
                    var saveResult = parser.Save<IAlertMessage>(am);
                    if (saveResult.ResultFlag == false) throw new Exception(result.ResultMessage);
                }
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }
    }

    public class PushWeiXinManager
    {
        public static void SendApproveMessageToWx(BusinessObjectParser parser, int OriginatorId, int TargetEntry, int ToUser, string ObjectType, string message, string RequestType, string templatejson)
        {
            #region
            /// <summary>
            /// 公众号Id
            /// </summary>
            var appId = System.Configuration.ConfigurationManager.AppSettings["appId_OfficialAccounts"];
            /// <summary>
            /// 公众号
            /// </summary>
            var appSecret = System.Configuration.ConfigurationManager.AppSettings["appSecret_OfficialAccounts"];

            /// <summary>
            /// 小程序
            /// </summary>
            var appId_miniProgram = System.Configuration.ConfigurationManager.AppSettings["appId_MiniProgram"];
            /// <summary>
            /// 小程序
            /// </summary>
            var appSecret_miniProgram = System.Configuration.ConfigurationManager.AppSettings["appSecret_MiniProgram"];
            #endregion
            string Originator = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", OriginatorId).UserName;

            var template = Common.GetTemplate(templatejson);
            var json = template.Replace("{WeChatOpenId}", UserManager.GetUser(ToUser, null).WechatOpenID)
                .Replace("{url}", "http://oa.magicdata.net.cn")
                .Replace("{miniprogramAppId}", appId_miniProgram)
                .Replace("{DocEntry}", TargetEntry.ToString())
                .Replace("{first}", message)
                .Replace("{keyword1}", RequestType)
                .Replace("{keyword2}", TargetEntry.ToString())
                .Replace("{keyword3}", Originator)
                .Replace("{keyword4}", DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss.fff"))
                .Replace("{remark}", "");

            var ac = MagicBox.WeChat.SDK.GetWeChatAccessToken(appId, appSecret);
            var wechatResult = MagicBox.WeChat.SDK.sendMessage(json, ac.access_token);
            LogHelper.Write(wechatResult);
        }
        /// <summary>
        /// 微信推送发起人消息
        /// </summary>
        /// <param name="parser">BusinessObjectParser对象</param>
        /// <param name="TargetEntry">单据编号</param>
        /// <param name="Amount">金额</param>
        /// <param name="ApproveStatus">审批状态</param>
        /// <param name="ApproveContents">审批意见</param>
        /// <param name="ToUser">推送目标用户ID</param>
        /// <param name="DetailPath">小程序打开路径[eg:costReim/detail/detail、costApp/cadetail/cadetail、ReseFund/rfdetail/rfdetail]</param>
        /// <param name="RequestType">单据类型[eg:个人报销、分摊报销、借款申请]</param>
        /// <param name="templatejson">模板名称</param>
        /// <param name="Message">提醒信息</param>
        public static void SendApproveResultMessageToWx(BusinessObjectParser parser,
            int TargetEntry, string BusinessOrderNo, string Amount, string ApproveStatus,
            string ApproveContents, int ToUser, string DetailPath, string RequestType,
            string templatejson, string Message, string Remark = null)
        {
            #region
            /// <summary>
            /// 公众号Id
            /// </summary>
            var appId = System.Configuration.ConfigurationManager.AppSettings["appId_OfficialAccounts"];
            /// <summary>
            /// 公众号
            /// </summary>
            var appSecret = System.Configuration.ConfigurationManager.AppSettings["appSecret_OfficialAccounts"];

            /// <summary>
            /// 小程序
            /// </summary>
            var appId_miniProgram = System.Configuration.ConfigurationManager.AppSettings["appId_MiniProgram"];
            /// <summary>
            /// 小程序
            /// </summary>
            var appSecret_miniProgram = System.Configuration.ConfigurationManager.AppSettings["appSecret_MiniProgram"];
            #endregion

            var template = Common.GetTemplate(templatejson);
            var json = template.Replace("{WeChatOpenId}", UserManager.GetUser(ToUser, null).WechatOpenID)
                .Replace("{url}", "http://oa.magicdata.net.cn")
                .Replace("{miniprogramAppId}", appId_miniProgram)
                .Replace("{DocEntry}", "审批单号:" + TargetEntry.ToString())
                .Replace("{first}", Message)//"您好，你有一个申请(XXX步)已完成审批"
                .Replace("{keyword1}", RequestType)
                .Replace("{keyword2}", "申请单号:" + BusinessOrderNo)
                .Replace("{keyword3}", ApproveStatus)
                .Replace("{keyword4}", ApproveContents)
                .Replace("{keyword5}", DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss.fff"))
                .Replace("{remark}", Remark);

            var ac = MagicBox.WeChat.SDK.GetWeChatAccessToken(appId, appSecret);
            var wechatResult = MagicBox.WeChat.SDK.sendMessage(json, ac.access_token);
            LogHelper.Write(wechatResult);
        }
    }
}
