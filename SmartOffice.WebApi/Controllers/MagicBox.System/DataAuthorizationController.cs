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
    /// 数据权限
    /// </summary>
    [Authorize]
    public class DataAuthorizationController : ApiControllerManager
    {
        /// <summary>
        /// 获取条数
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [Route("api/DataAuthorization/GetDataAuthorizationList")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new DataAuthorizationManager();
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
        /// <param name="DataAuthorization"></param>
        /// <returns></returns>

        [Route("api/DataAuthorization/Save")]
        [HttpPost]
        public WebApiResponse Save(DataAuthorization DataAuthorization)
        {
            try
            {
                var manager = new DataAuthorizationManager();
                return manager.Save(DataAuthorization, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}