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
    /// 绩效业绩
    /// </summary>
    public class PerformanceController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Performance/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new PerformanceManager();
                var result = manager.APIController(request, CurrentUserId, "Performance", "EmployeeId", "EmployeeId");
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据ByUserId
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Performance/GetRecordsByUserId")]
        public WebApiResponse GetRecordsByUserId(WebApiRequest request)
        {
            try
            {
                var manager = new PerformanceManager();
                var result = manager.GetRecordsForCurrentUser(request, CurrentUserId);
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据ByUserId
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Performance/GetRecordsList")]
        public WebApiResponse GetRecordsList(WebApiRequest request)
        {
            try
            {
                var manager = new PerformanceManager();
                var result = manager.GetRecords(request);
                return result;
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
        [Route("api/Performance/Save")]
        public WebApiResponse Save(IList<Performance> Entity)
        {
            try
            {
                var manager = new PerformanceManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}