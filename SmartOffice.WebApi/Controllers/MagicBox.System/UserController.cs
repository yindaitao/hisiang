using MagicBox.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using MagicBox.Models;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 用户相关
    /// </summary>
    [Authorize]
    public class UserController : ApiControllerManager
    {
        /// <summary>
        /// 获取条数
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [Route("api/User/GetUsers")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new UserManager();
                
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存数据
        /// </summary>
        /// <param name="user"></param>
        /// <returns></returns>

        [Route("api/User/Save")]
        [HttpPost]
        public WebApiResponse Save(User user)
        {
            try
            {
                UserManager manager = new UserManager();
                return manager.Save(user, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}