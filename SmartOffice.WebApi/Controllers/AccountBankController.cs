using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using SmartOffice.BusinessLogic;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 洲/区域
    /// </summary>
    [Authorize]
    public class AccountBankController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据（待办主数据）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/AccountBank/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new AccountBankManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}