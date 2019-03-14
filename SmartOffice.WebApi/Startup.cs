using System;
using System.Threading.Tasks;
using Microsoft.Owin;
using Owin;
using Microsoft.Owin.Security.OAuth;
using MagicBox.Providers;
using Microsoft.Owin.Security.Cookies;
using Microsoft.Owin.Security;

[assembly: OwinStartup(typeof(MagicBox.WebApp.Startup))]
namespace MagicBox.WebApp
{
    public class Startup
    {
        public void Configuration(IAppBuilder app)
        {
            //跨域操作
            app.UseCors(Microsoft.Owin.Cors.CorsOptions.AllowAll);

            #region 构建权限服务
            #region auth options
            var OAuthOptions = new OAuthAuthorizationServerOptions
            {
                //客户端应用可以直接访问并得到访问令牌的地址， 必须以前倒斜杠 "/" 开始， 例如： /Token ， 如果想客户端颁发了 client_secret ， 那么客户端必须将其发送到这个地址；
                TokenEndpointPath = new PathString("/Token"),
                //应用程序提供和 OAuth 认证中间件交互的 IOAuthAuthorizationServerProvider 实例， 通常可以使用默认的 OAuthAuthorizationServerProvider ， 并设置委托函数即可。
                Provider = new ApplicationOAuthProvider(),
                //允许客户端的return_uri参数不是https地址，则设置为true。
                AllowInsecureHttp = true,
                //access token过期日期
                AccessTokenExpireTimeSpan = TimeSpan.FromDays(1)


                /*
				•AuthorizeEndpointPath : 客户端应用将用户浏览器重定向到用户同意颁发令牌或代码的地址， 必须以前倒斜杠 "/" 开始， 例如： /Authorize ；
				•TokenEndpointPath : 客户端应用可以直接访问并得到访问令牌的地址， 必须以前倒斜杠 "/" 开始， 例如： /Token ， 如果想客户端颁发了 client_secret ， 那么客户端必须将其发送到这个地址；
				•ApplicationCanDisplayErrors : 如果希望在 /Authorize 这个地址显示自定义错误信息， 则设置为 true ， 只有当浏览器不能被重定向到客户端时才需要， 比如 client_id 和 redirect_uri 不正确； /Authorize 节点可以通过提取添加到 OWIN 环境的 oauth.Error 、 oauth.ErrorDescription 和 oauth.ErrorUri 属性来显示错误； 如果设置为 false ， 客户端浏览器将会被重定向到默认的错误页面；
				•AllowInsecureHttp : 如果允许客户端的 return_uri 参数不是 HTTPS 地址， 则设置为 true 。
				•Provider : 应用程序提供和 OAuth 认证中间件交互的 IOAuthAuthorizationServerProvider 实例， 通常可以使用默认的 OAuthAuthorizationServerProvider ， 并设置委托函数即可。
				•AuthorizationCodeProvider : 提供返回给客户端能且只能使用一次的认证码， 出于安全性考虑， OnCreate/OnCreateAsync 生成的认证码必须只能在 OnReceive/OnReceiveAsync 使用一次；
				•RefreshTokenProvider : 刷新令牌， 如果这个属性没有设置， 则不能从 /Token 刷新令牌。

				*/
            };
            #endregion
            #region cookie auth
            // 使应用程序可使用 Cookie 存储登录用户的信息
            app.UseCookieAuthentication(new CookieAuthenticationOptions());
            app.UseCookieAuthentication(new CookieAuthenticationOptions
            {
                AuthenticationType = "ApplicationCookie",
                LoginPath = new PathString("/Account/Login"),
                Provider = new CookieAuthenticationProvider
                {
                    //    // 当用户登录时使应用程序可以验证安全戳。
                    //    // 这是一项安全功能，当你更改密码或者向帐户添加外部登录名时，将使用此功能。
                    //    OnValidateIdentity = SecurityStampValidator.OnValidateIdentity<ApplicationUserManager, ApplicationUser>(
                    //            validateInterval: TimeSpan.FromMinutes(20),
                    //            regenerateIdentity: (manager, user) => user.GenerateUserIdentityAsync(manager))
                    //}
                }
            });
            #endregion
            app.UseOAuthAuthorizationServer(OAuthOptions);
            //Bearer授权，必需要启用
            app.UseOAuthBearerAuthentication(new OAuthBearerAuthenticationOptions());
            #endregion
        }
    }
}
