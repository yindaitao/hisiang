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
        /// 保存集合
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

        /// <summary>
        /// 保存实体
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/WorkRecord/SaveEntity")]
        public WebApiResponse SaveEntity(WorkRecord Entity)
        {
            try
            {
                var manager = new WorkRecordManager();
                //以服务器的时间为准记录打卡时间
                if (Entity.DataFrom == Enumerator.emDataFrom.MiniProgram && Entity.UIStatus == Enumerator.emUIStatus.New)
                {
                    Entity.CheckDatetime = DateTime.Now;
                }
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}