using MagicBox.BusinessLogic;
using MagicBox.Log;
using Microsoft.Owin.Security;
using Microsoft.Owin.Security.Cookies;
using Microsoft.Owin.Security.OAuth;
using MagicBox.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Security.Claims;
using System.Threading.Tasks;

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
                //实例化用户管理类型
                var manager = new UserManager();
                //登陆
                var user = manager.Login(context.UserName, context.Password);
                if (user == null)
                {
                    context.SetError("invalid_grant", "用户名或密码不正确。");
                    return Task.FromResult<object>(null);
                }

                //声明
                var claims = new List<Claim>();
                claims.Add(new Claim(ClaimTypes.Name, user.UserId.ToString()));
                claims.Add(new Claim("UserId", user.UserId.ToString()));
                claims.Add(new Claim("UserCode", user.UserCode == null ? "" : user.UserCode));
                claims.Add(new Claim("UserName", user.UserName == null ? "" : user.UserName));
                claims.Add(new Claim("CompanyId", user.CompanyId == null ? "" : user.CompanyId));
                claims.Add(new Claim("CompanyName", user.CompanyName == null ? "" : user.CompanyName));
                claims.Add(new Claim("OrganizationCode", user.OrganizationCode == null ? "" : user.OrganizationCode));

                //Bearer授权
                ClaimsIdentity oAuthIdentity = new ClaimsIdentity(claims, OAuthDefaults.AuthenticationType);

                //cookie制授权
                ClaimsIdentity cookieIdentity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationType);

                //存储授权会话的状态；此部分值在前端是可以看到的
                AuthenticationProperties properties = new AuthenticationProperties(new Dictionary<string, string>()
                    {
                        { "User",Newtonsoft.Json.JsonConvert.SerializeObject(user) },
                        { "UserId", user.UserId.ToString() },
                        { "UserCode", user.UserCode.ToString() },
                        { "UserName", user.UserName.ToString() },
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
            // 资源所有者密码凭据未提供客户端 ID。
            if (context.ClientId == null)
            {
                context.Validated();
            }

            return Task.FromResult<object>(null);
        }
    }
}