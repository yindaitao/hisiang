using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 付费客户
    /// </summary>
    [Authorize]
    public class CompanyController : ApiControllerManager
    {
        /// <summary>
        /// 获取条数
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [Route("api/Company/GetCompanyList")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new CompanyManager();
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
        /// <param name="Company"></param>
        /// <returns></returns>

        [Route("api/Company/Save")]
        [HttpPost]
        public WebApiResponse Save(Company Company)
        {
            try
            {
                CompanyManager manager = new CompanyManager();
                return manager.Save(Company, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}