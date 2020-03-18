using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using MagicBox.Models;
using MagicBox.BusinessLogic;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 付费客户
    /// </summary>
    [Authorize]
    public class DepBaseAuthorizationController : ApiControllerManager
    {
        /// <summary>
        /// 获取条数
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [Route("api/DepBaseAuthorization/GetDepBaseAuthorizationList")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new DepBaseAuthorizationManager();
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
        /// <param name="DepBaseAuthorization"></param>
        /// <returns></returns>

        [Route("api/DepBaseAuthorization/Save")]
        [HttpPost]
        public WebApiResponse Save(DepBaseAuthorization DepBaseAuthorization)
        {
            try
            {
                var manager = new DepBaseAuthorizationManager();
                return manager.Save(DepBaseAuthorization, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}