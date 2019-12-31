using MagicBox.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web.Http;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Models;
using Microsoft.Owin.Security.Cookies;
using SmartOffice.Models;

namespace MagicBox.Controllers
{
    [Authorize]
    public class InitializeController : ApiControllerManager
    {
        /// <summary>
        /// 获取条数
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [Route("api/Initialize/GetInitialize")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new InitializeManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存数据
        /// </summary>
        /// <param name="Initialize"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>

        [Route("api/Initialize/Save")]
        [HttpPost]
        public WebApiResponse Save(Initialize Entity)
        {
            try
            {
                InitializeManager manager = new InitializeManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}