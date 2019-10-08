using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using static MagicBox.BusinessLogic.Common;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 借款冲销明细
    /// </summary>
    [Authorize]
    public class WriteOffForBorrowController : ApiControllerManager
    {

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>   
        ///[Zip]
        [HttpPost]
        [Route("api/WriteOffForBorrow/GetRecords")]
        public WebApiResponse GetBorrowList(WebApiRequest request)
        {
            try
            {
                var manager = new WriteOffForBorrowManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        
    }
}