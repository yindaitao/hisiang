using MagicBox.BusinessLogic;
using MagicBox.Log;
using Microsoft.Owin.Security;
using Microsoft.Owin.Security.Cookies;
using Microsoft.Owin.Security.OAuth;
using System;
using System.Collections.Generic;
using System.Security.Claims;
using System.Threading.Tasks;
using System.Configuration;
using static MagicBox.Common.WebApi.WebApiMethod;
using System.IO;
using Newtonsoft.Json;
using Nbcb.Cobp.SDK;

namespace MagicBox.Providers
{
    public static class test
    {
        public static object islock = new object();
        public static bool flag = false;
        static test()
        {
            lock (islock)
            {
                if (flag == false) flag = init();
            }

        }

        private static bool init()
        {
            string path = System.AppDomain.CurrentDomain.BaseDirectory;// System.IO.Path.GetFullPath("../..");//获取项目根目录
            string configName = "config-nbbank.json";
            var flag = NbcbSDK.initSDK(path + configName);
            Logger.Writer("中间");
            Logger.Writer("111" + flag);
            Console.Write(flag);
            return flag;
        }

    }
    /// <summary>
    /// 应用程序权限提供者
    /// </summary>
    public class ApplicationOAuthProvider : OAuthAuthorizationServerProvider
    {
        /// <summary>
        /// 当对令牌终结点的请求以  "grant_type" 或 "password"时调用。
        /// 当用户将名称和密码凭据直接提供给客户端应用程序的用户界面时, 
        /// 客户端应用程序使用那些来获取  "access_token " 和可选  "refresh_token " 时, 就会出现这种情况。
        /// 如果 web 应用程序支持资源所有者凭据授予类型, 则它必须验证上下文context.Username和context.Password。发出访问令牌的上下文。
        /// 必须使用新票证来调用验证, 其中包含与访问令牌相关的资源所有者的声明。
        /// 应用程序应采取适当的措施, 以确保端点不会被恶意调用方滥用。
        /// 默认行为是拒绝此授予类型。
        /// </summary>
        /// <param name="context"></param>
        /// <returns></returns>
        public override Task GrantResourceOwnerCredentials(OAuthGrantResourceOwnerCredentialsContext context)
        {
            try
            {
                Console.WriteLine(test.flag);

                //实例化用户管理类型
                Logger.Writer("进入  GrantResourceOwnerCredentials");
                var manager = new UserManager();
                Models.IUser user = null;
                if (context.ClientId != "seajet")
                {
                    user = manager.Login(context.UserName, context.Password);

                    if (user == null)
                    {
                        context.SetError("invalid_grant", "用户名或密码不正确。");
                        return Task.FromResult<object>(null);
                    }
                    Logger.Writer("ClientId不是seajet");
                }
                if (context.ClientId == "seajet")
                {
                    Logger.Writer("ClientId是seajet");
                    var timestamp = context.Password.Split(';')[0];

                    var startValidDate = DateTime.Now.AddMinutes(-1);
                    var endValidDate = DateTime.Now.AddMinutes(1);
                    var timelint = MagicBox.Common.ConvertEx.TimeStampToDateTime(timestamp);

                    if ((startValidDate < timelint && endValidDate > timelint) == false)
                    {
                        context.SetError("invalid_grant", "登陆地址已过期。");
                        return Task.FromResult<object>(null);
                    }
                    user = manager.Login(Convert.ToInt32(context.UserName));
                    Logger.Writer(context.UserName);

                }
                #region 移动端登录
                if (!string.IsNullOrEmpty(context.Scope[0]))
                {
                    WeChatCode weChatCode = Newtonsoft.Json.JsonConvert.DeserializeObject<WeChatCode>(context.Scope[0]);
                    bool SaveFlag = false;
                    //微信重定向后的code值
                    var code = weChatCode.Code;
                    //权限code值获取token                
                    var appId = "";
                    var appSecret = "";
                    switch (weChatCode.Flag)
                    {
                        //公众号
                        case emWeChat.OfficialAccounts:
                            appId = ConfigurationManager.AppSettings["appId"];
                            appSecret = ConfigurationManager.AppSettings["appSecret"];
                            var url = string.Format("https://api.weixin.qq.com/sns/jscode2session?appid={0}&secret={1}&js_code={2}&grant_type=authorization_code", appId, appSecret, code);
                            var json = GetMethod(url);
                            var obj = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);
                            var openid = obj["openid"];
                            user.WechatOpenID = openid;
                            //存储微信ID
                            manager.Save(user, user.UserId);
                            break;
                        //小程序
                        case emWeChat.MiniProgram:
                            //appId = ConfigurationManager.AppSettings["appId_MiniProgram"];
                            //appSecret = ConfigurationManager.AppSettings["appSecret_MiniProgram"];
                            //url = string.Format("https://api.weixin.qq.com/sns/jscode2session?appid={0}&secret={1}&js_code={2}&grant_type=authorization_code", appId, appSecret, code);
                            //json = GetMethod(url);
                            //obj = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);
                            //openid = obj["openid"];
                            //user.WechatOpenID_MP = openid;
                            #region 第一次登录
                            if (weChatCode.OtherInfo.IsFirst)
                            {
                                user.Avatar = weChatCode.OtherInfo.Avatar;
                                user.WechatOpenID_MP = weChatCode.OtherInfo.Openid;
                                //存储微信ID
                                manager.Save(user, user.UserId);
                            }
                            #endregion

                            #region 正常登录

                            #endregion
                            break;
                        default:
                            break;
                    }

                }

                #endregion
                //声明在Controller层可以看到值
                var claims = new List<Claim>();
                claims.Add(new Claim(ClaimTypes.Name, user.UserId.ToString()));
                claims.Add(new Claim("UserId", user.UserId.ToString()));
                claims.Add(new Claim("UserCode", user.UserCode == null ? "" : user.UserCode));
                claims.Add(new Claim("UserName", user.UserName == null ? "" : user.UserName));
                claims.Add(new Claim("BranchId", user.CompanyId == null ? "" : user.CompanyId));
                claims.Add(new Claim("Organization", user.OrganizationCode == null ? "" : user.OrganizationCode));
                claims.Add(new Claim("UserType", user.UserType.ToString()));

                //Bearer授权
                ClaimsIdentity oAuthIdentity = new ClaimsIdentity(claims, OAuthDefaults.AuthenticationType);

                //cookie制授权
                ClaimsIdentity cookieIdentity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationType);

                var companyId = user.CompanyId == null ? "" : user.CompanyId;
                var companyName = user.CompanyName == null ? "" : user.CompanyName;
                var organizationCode = user.OrganizationCode == null ? "" : user.OrganizationCode;
                var organizationName = user.OrganizationName == null ? "" : user.OrganizationName;
                var avatar = user.Avatar == null ? "" : user.Avatar;
                //存储授权会话的状态；此部分值在前端是可以看到的
                AuthenticationProperties properties = new AuthenticationProperties(new Dictionary<string, string>()
                    {
                        //{ "User",Newtonsoft.Json.JsonConvert.SerializeObject(user) },
                        { "UserId", user.UserId.ToString() },
                        { "UserCode", user.UserCode.ToString() },
                        { "UserName", user.UserName.ToString() },
                        { "CompanyId",companyId },
                        { "CompanyName",companyName },
                        { "OrganizationCode", organizationCode },
                        { "OrganizationName", organizationName },
                        { "UserType", user.UserType.ToString() },
                        { "Avatar", avatar },
                        { "IsCFO",user.IsCFO.ToString()}
                });

                //添加授权状态
                AuthenticationTicket ticket = new AuthenticationTicket(oAuthIdentity, properties);

                //已确认的
                context.Validated(ticket);

                //设置Set-Cookie值
                context.Request.Context.Authentication.SignIn(cookieIdentity);

                //日志
                Logger.Writer(user.UserCode + " - " + user.UserName + " 已登陆系统！");

                return Task.FromResult<object>(null);
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
                context.SetError("invalid_grant", ex.Message);
                return Task.FromResult<object>(null);
            }
        }

        /// <summary>
        /// 在成功的令牌终结点请求的最后阶段调用。
        /// 应用程序可以实现此调用, 以便对用于发布访问或刷新令牌的声明进行最终修改。
        /// 还可以使用此调用来向令牌端点的 json 响应正文中添加其他响应参数。
        /// </summary>
        /// <param name="context"></param>
        /// <returns></returns>
        public override Task TokenEndpoint(OAuthTokenEndpointContext context)
        {
            foreach (KeyValuePair<string, string> property in context.Properties.Dictionary)
            {
                context.AdditionalResponseParameters.Add(property.Key, property.Value);
            }

            return Task.FromResult<object>(null);
        }

        /// <summary>
        /// Called to validate that the origin of the request is a registered "client_id",
        /// and that the correct credentials for that client are present on the request.
        /// If the web application accepts Basic authentication credentials, context.TryGetBasicCredentials(out
        /// clientId, out clientSecret) may be called to acquire those values if present
        /// in the request header. If the web application accepts "client_id" and "client_secret"
        /// as form encoded POST parameters, context.TryGetFormCredentials(out clientId,
        /// out clientSecret) may be called to acquire those values if present in the request
        /// body. If context.Validated is not called the request will not proceed further.
        /// </summary>
        /// <param name="context"></param>
        /// <returns></returns>
        public override Task ValidateClientAuthentication(OAuthValidateClientAuthenticationContext context)
        {
            try
            {
                string clientId, clientSecret;
                context.TryGetBasicCredentials(out clientId, out clientSecret);
                var cli = new List<string> { "seajet", "magic" };
                if (cli.Contains(clientId) && clientSecret == "1234")
                {
                    context.Validated();
                }
                else
                {
                    context.SetError("invalid_grant", "您的访问被阻止，请联系管理员获取 clientId;");
                }
                return Task.FromResult<object>(null);
            }
            catch (Exception ex)
            {
                context.SetError("invalid_grant", ex.Message);
                return Task.FromResult<object>(null);
            }
        }


        public override Task GrantClientCredentials(OAuthGrantClientCredentialsContext context)
        {
            var oAuthIdentity = new ClaimsIdentity(context.Options.AuthenticationType);
            oAuthIdentity.AddClaim(new Claim(ClaimTypes.Name, "magic"));
            var ticket = new AuthenticationTicket(oAuthIdentity, new AuthenticationProperties());
            context.Validated(ticket);
            return base.GrantClientCredentials(context);
        }

        public override Task GrantAuthorizationCode(OAuthGrantAuthorizationCodeContext context)
        {
            Console.WriteLine(context);
            return base.GrantAuthorizationCode(context);
        }

        /// <summary>
        /// 登陆成功后调用 
        /// 第三步调用
        /// </summary>
        /// <param name="context"></param>
        /// <returns></returns>
        public override Task TokenEndpointResponse(OAuthTokenEndpointResponseContext context)
        {
            Console.WriteLine(context);
            return base.TokenEndpointResponse(context);
        }

        public override Task AuthorizationEndpointResponse(OAuthAuthorizationEndpointResponseContext context)
        {
            Console.WriteLine(context);
            return base.AuthorizationEndpointResponse(context);
        }

        //移动端登录
        private class WeChatCode
        {
            //1 小程序 2 公众号
            public emWeChat Flag { get; set; }

            public string Code { get; set; }

            public WxUserInfo OtherInfo { get; set; }

        }
        private class WxUserInfo
        {
            public bool IsFirst { get; set; }
            public string Openid { get; set; }
            public string Avatar { get; set; }
        }
        public enum emWeChat
        {
            /// <summary>
            /// 公众号
            /// </summary>
            OfficialAccounts,
            /// <summary>
            /// 小程序
            /// </summary>
            MiniProgram,
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="uri"></param>
        /// <returns></returns>
        private string GetMethod(string uri, string ContentType = "application/json", bool isCookie = false)
        {
            var json = string.Empty;
            var request = GetRequest(uri);
            request.ContentType = ContentType;//"application/x-www-form-urlencoded; charset=UTF-8";
            if (isCookie) request.Headers.Add("Cookie", Config.Cookie);
            var response = request.GetResponse();
            using (var stream = response.GetResponseStream())
            {
                var sr = new StreamReader(stream);
                json = sr.ReadToEnd();
            }
            return json;
        }
    }
}