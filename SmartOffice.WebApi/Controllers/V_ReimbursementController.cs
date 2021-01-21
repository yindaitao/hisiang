using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using MagicBox.Common.WebApi;
using static SmartOffice.Common;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 报销
    /// </summary>
    [Authorize]
    public class V_ReimbursementController : ApiControllerManager
    {

        /// <summary>
        /// 获取数据（报销类型）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/V_Reimbursement/GetRecords")]
        public WebApiResponse GetReimbursementList(WebApiRequest request)
        {
            try
            {
                var manager = new V_ReimbursementManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


    }
}