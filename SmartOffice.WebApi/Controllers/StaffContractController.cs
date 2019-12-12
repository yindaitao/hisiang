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
    /// 请假
    /// </summary>
    [Authorize]
    public class StaffContractController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/StaffContract/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new StaffContractManager();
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
        [Route("api/StaffContract/Save")]
        [HttpPost]
        public WebApiResponse Save(StaffContract Entity)
        {
            try
            {
                var manager = new StaffContractManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/StaffContract/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new StaffContractManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}