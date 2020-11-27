using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using static SmartOffice.Common;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 预付款冲销明细
    /// </summary>
    [Authorize]
    public class WriteOffForPePrePaymentController : ApiControllerManager
    {

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>   
        ///[Zip]
        [HttpPost]
        [Route("api/WriteOffForPePrePayment/GetRecords")]
        public WebApiResponse GetPePrePaymentList(WebApiRequest request)
        {
            try
            {
                var manager = new WriteOffForPePrePaymentManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}