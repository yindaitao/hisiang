using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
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
    /// 每人每天排班记录
    /// </summary>
    public class EveryUserDayScheduleLogController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/EveryUserDayScheduleLog/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new EveryUserDayScheduleLogManager();
                return manager.APIController(request, CurrentUserId, "EveryUserDayScheduleLog", "CreatorId", "UserId");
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
        [Route("api/EveryUserDayScheduleLog/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new EveryUserDayScheduleLogManager();
                return manager.GetMaxDocEntry();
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
        [HttpPost]
        [Route("api/EveryUserDayScheduleLog/Save")]
        public WebApiResponse Save(EveryUserDayScheduleLog Entity)
        {
            try
            {
                var manager = new EveryUserDayScheduleLogManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 备份每人每天排班
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/EveryUserDayScheduleLog/BakEveryUserDayScheduleLog")]
        public WebApiResponse BakEveryUserDayScheduleLog(WebApiRequest request)
        {
            try
            {
                var manager = new EveryUserDayScheduleLogManager();
                return manager.BakEveryUserDayScheduleLog(request, string.IsNullOrEmpty(CurrentUserId.ToString()) && CurrentUserId <= 0 ? 1 : CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}