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

namespace MagicBox.Providers
{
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

                if (context.ClientId != "seajet")
                {
                    if (context.UserName == "user" && context.Password == "")
                    {

                        context.SetError("invalid_grant", "用户名或密码不正确。");
                        return Task.FromResult<object>(null);
                    }
                }
                if (context.ClientId == "seajet")
                {
                    var timestamp = context.Password.Split(';')[0];

                    var startValidDate = DateTime.Now.AddMinutes(-1);
                    var endValidDate = DateTime.Now.AddMinutes(1);
                    var timelint = MagicBox.Common.ConvertEx.TimeStampToDateTime(timestamp);

                    if ((startValidDate < timelint && endValidDate > timelint) == false)
                    {
                        context.SetError("invalid_grant", "登陆地址已过期。");
                        return Task.FromResult<object>(null);
                    }
                }

                //声明在Controller层可以看到值
                var claims = new List<Claim>();
                claims.Add(new Claim(ClaimTypes.Name, "1"));
                claims.Add(new Claim("UserId", "1"));
                claims.Add(new Claim("UserCode", "magic"));
                claims.Add(new Claim("UserName", "magic"));

                //Bearer授权
                ClaimsIdentity oAuthIdentity = new ClaimsIdentity(claims, OAuthDefaults.AuthenticationType);

                //cookie制授权
                ClaimsIdentity cookieIdentity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationType);

                //存储授权会话的状态；此部分值在前端是可以看到的
                AuthenticationProperties properties = new AuthenticationProperties(new Dictionary<string, string>()
                    {
                        //{ "User",Newtonsoft.Json.JsonConvert.SerializeObject(user) },
                        { "UserId", "1" },
                        { "UserCode", "magic" },
                        { "UserName", "magic" },
                });

                //添加授权状态
                AuthenticationTicket ticket = new AuthenticationTicket(oAuthIdentity, properties);

                //已确认的
                context.Validated(ticket);

                //设置Set-Cookie值
                context.Request.Context.Authentication.SignIn(cookieIdentity);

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
            string clientId, clientSecret;
            context.TryGetBasicCredentials(out clientId, out clientSecret);
            var cli = new List<string> { "seajet", "magic" };
            if (cli.Contains(clientId) && clientSecret == "1234")
            {
                context.Validated();
            }
            return Task.FromResult<object>(null);
        }


        public override Task GrantClientCredentials(OAuthGrantClientCredentialsContext context)
        {
            var oAuthIdentity = new ClaimsIdentity(context.Options.AuthenticationType);
            oAuthIdentity.AddClaim(new Claim(ClaimTypes.Name, "magic"));
            var ticket = new AuthenticationTicket(oAuthIdentity, new AuthenticationProperties());
            context.Validated(ticket);
            return base.GrantClientCredentials(context);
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