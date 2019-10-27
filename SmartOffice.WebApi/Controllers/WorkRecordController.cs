using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers
{
    /// <summary>
    /// 出勤记录
    /// </summary>
    public class WorkRecordController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Route("api/WorkRecord/GetRecords")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new WorkRecordManager();
                return manager.GetRecordsForCurrentUser(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/WorkRecord/Save")]
        public WebApiResponse Save(IList<WorkRecord> Entity)
        {
            try
            {
                var manager = new WorkRecordManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}