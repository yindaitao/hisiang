using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using MagicBox.WebApi;
using MagicBox.WeChat;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using System.Web;
using System.Web.Http;
using static MagicBox.Common.WebApi.WebApiMethod;

namespace MagicBox.Controllers
{
    /// <summary>
    /// WeChat
    /// </summary>
    [Authorize]
    public class WeChatController : ApiControllerManager
    {
        /// <summary>
        /// 生成临时二维码
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpGet]
        [Route("api/WeChat/followQRCode")]
        public WebApiResponse FollowQRCode()
        {
            try
            {
                var userManager = new UserManager();
                var user = userManager.Login(CurrentUserId);
                var isWeChat = ConfigurationManager.AppSettings["isWeChat"];
                if (string.IsNullOrEmpty(user.WechatOpenID) && Convert.ToBoolean(isWeChat))
                {
                    var value = "follow:" + CurrentUserId.ToString();
                    var url = MagicBox.WeChat.SDK.CreateQRCode(600, value);
                    return new WebApiResponse
                    {
                        RecordCount = 1,
                        data = url
                    };
                }
                return new WebApiResponse
                {
                    RecordCount = -1,
                    data = null
                };
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 生成临时二维码
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/WeChat/FollowQRCodeByUserId")]
        public WebApiResponse FollowQRCodeByUserId([FromBody]int Keyvalue)
        {
            try
            {
                var userManager = new UserManager();
                var user = UserManager.GetUser(Keyvalue);
                var isWeChat = ConfigurationManager.AppSettings["isWeChat"];
                if (string.IsNullOrEmpty(user.WechatOpenID) && Convert.ToBoolean(isWeChat))
                {
                    var value = "follow:" + Keyvalue.ToString();
                    var url = MagicBox.WeChat.SDK.CreateQRCode(600, value);
                    return new WebApiResponse
                    {
                        RecordCount = 1,
                        data = url
                    };
                }
                return new WebApiResponse
                {
                    RecordCount = -1,
                    data = null
                };
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 接收微信发的信息
        /// </summary>
        [Zip]
        [AcceptVerbs("GET", "POST")]
        [AllowAnonymous]
        [Route("api/WeChat/WeChatMessage")]
        public void SendMessage()
        {
            try
            {
                string echoString = System.Web.HttpContext.Current.Request.QueryString["echoStr"];
                string signature = System.Web.HttpContext.Current.Request.QueryString["signature"];
                string timestamp = System.Web.HttpContext.Current.Request.QueryString["timestamp"];
                string nonce = System.Web.HttpContext.Current.Request.QueryString["nonce"];
                string token = System.Configuration.ConfigurationManager.AppSettings["token"];
                if (SDK.CheckSignature(token, signature, timestamp, nonce) == false)
                {
                    //此请求非微信发起，不予处理
                    return;
                }

                var request = ControllerContext.Request;
                if (request.Method == HttpMethod.Post)
                {
                    if (request.Content.Headers.ContentLength > 0)
                    {
                        var content = request.Content.ReadAsStringAsync();
                        var resultMessage = ParserWeChatMessage(content.Result);
                        if (string.IsNullOrEmpty(resultMessage) == false)
                        {
                            Logger.Writer(resultMessage);
                            System.Web.HttpContext.Current.Response.Write(resultMessage);
                            System.Web.HttpContext.Current.Response.End();
                        }
                    }
                }
                else
                {
                    if (string.IsNullOrEmpty(echoString) == false)
                    {
                        System.Web.HttpContext.Current.Response.Write(echoString);
                        System.Web.HttpContext.Current.Response.End();
                    }
                }
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 采购点击事件
        /// </summary>
        /// <param name="menuId"></param>
        [Zip]
        [HttpGet]
        [AllowAnonymous]
        [Route("api/WeChat/MenuClick")]
        [Obsolete]
        public IHttpActionResult MenuClick(string menuId)
        {
            var url = System.Configuration.ConfigurationManager.AppSettings["url"];
            try
            {
                string code = System.Web.HttpContext.Current.Request.QueryString["code"];
                Logger.Writer("code:" + code);
                if (string.IsNullOrEmpty(code) == false)
                {
                    var acessToken = SDK.GetWeChatAccessToken(code);
                    var openId = acessToken.openid;
                    var user = UserManager.GetUserForWeChatOpenId(openId);

                    if (user != null)
                    {
                        var MyCode = new Dictionary<string, string>()
                        {
                            //{"", userId}//键名必须为空
                            { "UserID",user.UserId.ToString()},
                            { "NowDate",DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss")},
                        };
                        //CryptoHelper helper = new CryptoHelper();
                        //string EncryptedCode = helper.Encrypt(Newtonsoft.Json.JsonConvert.SerializeObject(MyCode));
                        DESEncrypt encrypt = new DESEncrypt();
                        string EncryptedCode = encrypt.Encrypt(Newtonsoft.Json.JsonConvert.SerializeObject(MyCode));
                        EncryptedCode = HttpUtility.UrlEncode(EncryptedCode);
                        var userId = user.UserId;
                        string state = System.Web.HttpContext.Current.Request.QueryString["state"];
                        switch (state)
                        {
                            case "first":
                                url = url + "/WeChat/#/pages/index/menu1/menu1?code=" + EncryptedCode;
                                break;
                            case "second":
                                url = url + "/WeChat/#/pages/index/menu1/menu1?code=" + EncryptedCode;
                                break;
                            case "third":
                                break;
                        }
                    }
                    else//无此用户
                    {
                        url = url + "/WeChat/#/pages/index/menu1/menu1?code=" + code;
                    }
                }
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
            Logger.Writer("重定向地址：" + url);
            return Redirect(url);
        }

        /// <summary>
        /// 静默方式获取公众号openid
        /// </summary>
        /// <param name="menuId"></param>
        [Zip]
        [HttpGet]
        [AllowAnonymous]
        [Route("api/WeChat/GetPublicAccountOpenId")]
        public IHttpActionResult GetPublicAccountOpenId()
        {
            try
            {
                string code = System.Web.HttpContext.Current.Request.QueryString["code"];
                if (!string.IsNullOrEmpty(code))
                {
                    var acessToken = SDK.GetWeChatAccessToken(code);
                    var openId = acessToken.openid;
                    string UserId = System.Web.HttpContext.Current.Request.QueryString["id"];
                    if (!string.IsNullOrEmpty(UserId))
                    {
                        var user = UserManager.GetUser(Convert.ToInt32(UserId));
                        user.WechatOpenID = openId;
                        var parser = new BusinessObjectParser();
                        (user as User).UIStatus = MagicBox.MagicBoxEnumerator.emUIStatus.Modify;
                        var result = parser.Save<IUser>(user);
                    }

                }
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
            return null;
        }

        




        public class GetMiniProgramParams
        {
            public string Code { get; set; }
        }

        /// <summary>
        /// 通过Code获取小程序Openid
        /// </summary>
        /// <param name="menuId"></param>
        [AcceptVerbs("GET", "POST")]
        [AllowAnonymous]
        [Route("api/WeChat/GetMiniProgramOpenId")]
        public WebApiResponse GetMiniProgramOpenId(GetMiniProgramParams Code)
        {
            try
            {
                #region 获取OpenId  获取用户信息
                var appId = ConfigurationManager.AppSettings["appId_MiniProgram"];
                var appSecret = ConfigurationManager.AppSettings["appSecret_MiniProgram"];
                var url = string.Format("https://api.weixin.qq.com/sns/jscode2session?appid={0}&secret={1}&js_code={2}&grant_type=authorization_code", appId, appSecret, Code.Code);
                var json = GetMethod(url);
                var obj = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);
                var openid = obj["openid"];
                Models.IUser user = UserManager.GetUser(openid, true);
                var Result = new
                {
                    Openid = openid,
                    UserInfo = user
                };
                return new WebApiResponse()
                {
                    data = Result,
                    RecordCount = string.IsNullOrEmpty(openid) ? 0 : 1
                };
                #endregion
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
            return null;
        }

        private string GetMethod(string uri, string ContentType = "application/json", bool isCookie = false)
        {
            var json = string.Empty;
            var request = GetRequest(uri);
            request.ContentType = ContentType;//"application/x-www-form-urlencoded; charset=UTF-8";
            if (isCookie) request.Headers.Add("Cookie", MagicBox.Common.WebApi.WebApiMethod.Config.Cookie);
            var response = request.GetResponse();
            using (var stream = response.GetResponseStream())
            {
                var sr = new StreamReader(stream);
                json = sr.ReadToEnd();
            }
            return json;
        }

        /// <summary>
        /// 处理微信返回的数据
        /// </summary>
        /// <param name="stream"></param>
        private string ParserWeChatMessage(string content)
        {
            try
            {
                Logger.Writer(content);
                var xml = new System.Xml.XmlDocument();
                xml.LoadXml(content);
                var entity = new WeChatMessage
                {
                    ToUserName = GetXmlNodeValue(xml, "xml/ToUserName"),
                    FromUserName = GetXmlNodeValue(xml, "xml/FromUserName"),
                    CreateTime = GetXmlNodeValue(xml, "xml/CreateTime"),
                    MsgType = GetXmlNodeValue(xml, "xml/MsgType"),
                    Content = GetXmlNodeValue(xml, "xml/Content"),
                    MsgId = GetXmlNodeValue(xml, "xml/MsgId"),
                    Event = GetXmlNodeValue(xml, "xml/Event"),
                    EventKey = GetXmlNodeValue(xml, "xml/EventKey"),
                    MenuId = GetXmlNodeValue(xml, "xml/MenuId"),
                    Ticket = GetXmlNodeValue(xml, "xml/Ticket"),
                };
                return HandleWeChatMessage(entity);
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
                return null;
            }
        }

        /// <summary>
        /// 获取XML结节的值
        /// </summary>
        /// <param name="xml"></param>
        /// <param name="xPath"></param>
        /// <returns></returns>
        private string GetXmlNodeValue(System.Xml.XmlDocument xml, string xPath)
        {
            try
            {
                if (xml.SelectSingleNode(xPath) == null)
                    return null;
                else
                {
                    var value = xml.SelectSingleNode(xPath).InnerText;
                    return value;
                }
            }
            catch (Exception ex)
            {
                throw new Exception(xPath + " - " + ex.Message);
            }
        }

        /// <summary>
        /// 微信消息
        /// </summary>
        private class WeChatMessage
        {
            public string ToUserName { get; set; }
            public string FromUserName { get; set; }
            public string CreateTime { get; set; }
            public string MsgType { get; set; }
            public string Content { get; set; }
            public string Event { get; set; }
            public string EventKey { get; set; }
            public string MenuId { get; set; }
            public string Ticket { get; set; }
            public string MsgId { get; set; }
        }

        /// <summary>
        /// 处理消息
        /// </summary>
        /// <param name="entity"></param>
        private string HandleWeChatMessage(WeChatMessage entity)
        {
            var resultMessage = string.Empty;
            //事件处理
            switch (entity.MsgType)
            {
                case "text":
                    resultMessage = PackagingMessage(entity, "很高兴收到您的信息！");
                    break;
                case "event":
                    switch (entity.Event)
                    {
                        //订阅、关注
                        case "subscribe":
                            Logger.Writer("=======================================================================");
                            Logger.Writer(entity.EventKey);
                            Logger.Writer("=======================================================================");
                            if (string.IsNullOrEmpty(entity.EventKey))
                            {
                                #region 不还参数的关注
                                Follow(entity);
                                resultMessage = PackagingMessage(entity, "谢谢您的关注！");
                                #endregion
                            }
                            else
                            {
                                #region 带参数的关注
                                Follow(entity.EventKey, entity);
                                resultMessage = PackagingMessage(entity, "谢谢您的关注！");
                                #endregion
                            }
                            break;
                        case "unsubscribe":
                            UnFollow(entity.FromUserName);
                            break;
                        //已关注后扫码
                        case "SCAN":
                            if (string.IsNullOrEmpty(entity.EventKey))
                            {
                                #region 不还参数的关注
                                Follow(entity);
                                resultMessage = PackagingMessage(entity, "谢谢您的关注！");
                                #endregion
                            }
                            else
                            {
                                #region 带参数的关注
                                Follow(entity.EventKey, entity);
                                resultMessage = PackagingMessage(entity, "谢谢您的关注！");
                                #endregion
                            }
                            break;
                        //菜单点击事件
                        case "VIEW":
                            MenuClickEvent(entity.FromUserName, entity.MenuId);
                            break;
                    }
                    break;
            }
            return resultMessage;
        }

        /// <summary>
        /// 关注
        /// </summary>
        /// <param name="entity"></param>
        private void Follow(WeChatMessage entity)
        {

        }

        /// <summary>
        /// 带参数的关注
        /// </summary>
        /// <param name="qrscene"></param>
        /// <param name="entity"></param>
        private void Follow(string qrscene, WeChatMessage entity)
        {
            if (qrscene.StartsWith("qrscene_follow:") || qrscene.StartsWith("follow:"))
            {
                var str = qrscene.Split(':')[1];
                int userId;
                if (int.TryParse(str, out userId) == false) return;
                var openId = entity.FromUserName;
                var manager = new UserManager();
                Logger.Writer("openId:" + openId);
                manager.WeChatBinding(Convert.ToInt32(userId), openId);
            }
        }
        /// <summary>
        /// 取消关注
        /// </summary>
        /// <param name="qrscene"></param>
        /// <param name="entity"></param>
        private void UnFollow(string WeChatID)
        {
            var manager = new UserManager();
            manager.WeChatUnBinding(WeChatID);

        }
        /// <summary>
        /// 微信公众号自动登录
        /// </summary>
        /// <param name="menuId"></param>
        [HttpPost]
        [AllowAnonymous]
        [Route("api/WeChat/Login_OfficialAccounts")]
        public WebApiResponse Login_OfficialAccounts(string code)
        {
            //var url = System.Configuration.ConfigurationManager.AppSettings["url"];
            try
            {
                Logger.Writer("code:" + code);
                if (string.IsNullOrEmpty(code) == false)
                {
                    WeChatCode weChatCode = new WeChatCode();

                    //开发者测试用
                    string devCode = System.Configuration.ConfigurationManager.AppSettings["devCode"];
                    if (code == devCode)
                    {
                        weChatCode.UserID = 1;
                        weChatCode.NowDate = DateTime.Now;
                    }
                    else
                    {
                        DESEncrypt encrypt = new DESEncrypt();
                        weChatCode = Newtonsoft.Json.JsonConvert.DeserializeObject<WeChatCode>(encrypt.Decrypt(code));
                        Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(weChatCode));
                        //code超时 30秒
                        if (ExecDateDiff(weChatCode.NowDate, DateTime.Now) > 30)
                        {
                            return new WebApiResponse
                            {
                            };
                        }
                    }
                    var user = UserManager.GetUser(weChatCode.UserID);
                    //var user = UserManager.GetUser("oHjXG0-38kQJjtvMalKz30IFZtzU");
                    var Token = GetToken(user);
                    //WeChatLogin loginModel = new WeChatLogin();
                    //loginModel.Token = cookie;
                    //loginModel.User = user;
                    return new WebApiResponse
                    {
                        RecordCount = 1,
                        data = Token
                    };
                }
                else
                {
                    return new WebApiResponse();
                }
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
                return new WebApiResponse();
            }
        }

        /// <summary>
        /// 微信小程序自动登录
        /// </summary>
        /// <param name="code">小程序获取到的微信code</param>
        /// <returns></returns>
        [HttpPost]
        [AllowAnonymous]
        [Route("api/WeChat/Login_MiniProgram")]
        public WebApiResponse Login_MiniProgram(string code)
        {
            //var url = System.Configuration.ConfigurationManager.AppSettings["url"];
            try
            {
                Logger.Writer("MP_Code:" + code);
                if (string.IsNullOrEmpty(code) == false)
                {
                    var appId = ConfigurationManager.AppSettings["appId_MiniProgram"];
                    var appSecret = ConfigurationManager.AppSettings["appSecret_MiniProgram"];
                    var url = string.Format("https://api.weixin.qq.com/sns/jscode2session?appid={0}&secret={1}&js_code={2}&grant_type=authorization_code", appId, appSecret, code);
                    var json = MagicBox.Common.WebApi.WebApiMethod.GetMethod(url);
                    var obj = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);
                    var openid = obj["openid"];

                    var user = UserManager.GetUser(openid, true);
                    //var user = UserManager.GetUser("oHjXG0-38kQJjtvMalKz30IFZtzU");
                    var Token = GetToken(user);
                    //WeChatLogin loginModel = new WeChatLogin();
                    //loginModel.Token = cookie;
                    //loginModel.User = user;
                    return new WebApiResponse
                    {
                        RecordCount = 1,
                        data = Token
                    };
                }
                else
                {
                    return new WebApiResponse();
                }
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
                return new WebApiResponse();
            }
        }
        /// <summary>
        /// 微信解密自动登录
        /// </summary>
        private class WeChatCode
        {
            public int UserID { get; set; }
            public DateTime NowDate { get; set; }

        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="OpenId"></param>
        /// <param name="MenuId"></param>
        private void MenuClickEvent(string OpenId, string MenuId)
        {

        }

        /// <summary>
        /// 打开文件消息
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="message"></param>
        /// <returns></returns>
        private string PackagingMessage(WeChatMessage entity, string message)
        {
            var template = @"
                     <xml>
                     <ToUserName><![CDATA[{0}]]></ToUserName>
                     <FromUserName><![CDATA[{1}]]></FromUserName> 
                     <CreateTime>{2}</CreateTime>
                     <MsgType><![CDATA[text]]></MsgType>
                     <Content><![CDATA[{3}]]></Content>
                     </xml>
                     ";
            return string.Format(template, entity.FromUserName, entity.ToUserName, GetNowDatetime(), message);
        }

        /// <summary>
        /// 获取当前时间的整型类型
        /// </summary>
        /// <returns></returns>
        private string GetNowDatetime()
        {
            //设置初始时间
            DateTime start = new DateTime(1970, 1, 1);
            //获取当前时间，距离开始时间的秒数
            long cur = (long)(DateTime.Now - start).TotalSeconds;
            return cur.ToString();
        }
        /// <summary>
        /// HttpClient实现Post请求 返回Set-Cookie
        /// </summary>
        public string GetToken(IUser user)
        {

            string url = "http://" + this.Request.Headers.Host + "/Token";
            //设置HttpClientHandler的AutomaticDecompression
            var handler = new HttpClientHandler() { AutomaticDecompression = DecompressionMethods.GZip };
            //创建HttpClient（注意传入HttpClientHandler）
            using (var http = new HttpClient(handler))
            {
                //使用FormUrlEncodedContent做HttpContent
                var content = new FormUrlEncodedContent(new Dictionary<string, string>()
                {
                    //{"", userId}//键名必须为空
                    { "grant_type","password"},
                    { "username",user.UserCode},
                    { "password",user.Password},
                });

                //await异步等待回应
                var response = http.PostAsync(url, content);
                //var aaa = response.Result.Headers.GetValues("Set-Cookie").ToList()[0];
                //确保HTTP成功状态值
                //response.EnsureSuccessStatusCode();
                //await异步读取最后的JSON（注意此时gzip已经被自动解压缩了，因为上面的AutomaticDecompression = DecompressionMethods.GZip）
                //Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(response));

                var resultstring = response.Result.Content.ReadAsStringAsync().Result;

                return resultstring;
                //return Task.FromResult<object>(response);// ((string[])response.Headers.GetValues("Set-Cookie"))[0];
            }

        }

        /// <summary>
        /// 程序执行时间测试
        /// </summary>
        /// <param name="dateBegin">开始时间</param>
        /// <param name="dateEnd">结束时间</param>
        /// <returns>返回(秒)单位，比如: 0.00239秒</returns>
        private double ExecDateDiff(DateTime dateBegin, DateTime dateEnd)
        {
            TimeSpan ts1 = new TimeSpan(dateBegin.Ticks);
            TimeSpan ts2 = new TimeSpan(dateEnd.Ticks);
            TimeSpan ts3 = ts1.Subtract(ts2).Duration();
            //你想转的格式
            return ts3.TotalSeconds;
        }
    }


}