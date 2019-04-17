using MagicBox.Log;
using MagicBox.Download;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Web.Http;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using MagicBox.BusinessLogic;
using MagicBox.Models;
using MagicBox.Core;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 打印服务
    /// </summary>
    [Authorize]
    public class PrintServicesController : ApiControllerManager
    {
        /// <summary>
        /// 获取打印服务的报表
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/PrintServices/GetPrintReport")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new PrintServicesManager();

                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        
    }
}
