using MagicBox.WebApi;
using Microsoft.Owin.Security.Cookies;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 账号处理
    /// </summary>
    [Authorize]
    public class AccountController : ApiControllerManager
    {
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Account/Logout")]
        public HttpResponseMessage Logout()
        {
            try
            {
                Request.GetOwinContext().Authentication.SignOut(CookieAuthenticationDefaults.AuthenticationType);
                return new HttpResponseMessage(HttpStatusCode.OK);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}