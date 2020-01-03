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
    /// 排班
    /// </summary>
    [Authorize]
    public class ScheduleController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Schedule/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new ScheduleManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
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
        [Route("api/Schedule/Save")]
        public WebApiResponse Save(Schedule Entity)
        {
            try
            {
                var manager = new ScheduleManager();
                #region 保存前验证冲突
                foreach (var item in Entity.ScheduleLines)
                {
                    if (item.UIStatus == Enumerator.emUIStatus.Modify || item.UIStatus == Enumerator.emUIStatus.New || Entity.UIStatus == Enumerator.emUIStatus.Modify || Entity.UIStatus == Enumerator.emUIStatus.New)
                    {
                        manager.ValidateConflictBeforeSaveSchedule(item, Entity, CurrentUserId);
                    }
                }
                #endregion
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
        [Route("api/Schedule/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new ScheduleManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}