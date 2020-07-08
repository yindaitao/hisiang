using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 洲/区域
    /// </summary>
    [Authorize]
    public class BD_AcctPeriodController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BD_AcctPeriod/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new BD_AcctPeriodManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BD_AcctPeriod/Save")]
        public WebApiResponse Save(IList<BD_AcctPeriod> EntityList)
        {
            try
            {
                var manager = new BD_AcctPeriodManager();
                return manager.Save(EntityList, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}