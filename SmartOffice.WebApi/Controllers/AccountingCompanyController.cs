using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using SmartOffice.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers
{
    public class AccountingCompanyController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AccountingCompany/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new AccountingCompanyManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}