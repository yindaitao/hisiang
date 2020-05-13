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

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 排班变更计划
    /// </summary>
    public class ScheduleChangingPlanController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/ScheduleChangingPlan/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new ScheduleChangingPlanManager();
                var result= manager.GetRecordsForCompany(request,CurrentUserId);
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
        [Route("api/ScheduleChangingPlan/Save")]
        public WebApiResponse Save(ScheduleChangingPlan Entity)
        {
            try
            {
                var manager = new ScheduleChangingPlanManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存集合
        /// </summary>
        /// <param name="EntityList"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/ScheduleChangingPlan/SaveList")]
        public WebApiResponse SaveList(IList<ScheduleChangingPlan> EntityList)
        {
            try
            {
                var manager = new ScheduleChangingPlanManager();
                return manager.SaveList(EntityList, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}