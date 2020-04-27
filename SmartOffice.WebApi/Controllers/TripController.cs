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
    /// 出差
    /// </summary>
    public class TripController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Trip/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new TripManager();
                return manager.APIController(request, CurrentUserId, "Trip", "CreatorId", "UserId");
                //return manager.GetRecordsForCurrentUser(request, CurrentUserId);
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
        [Route("api/Trip/Save")]
        [HttpPost]
        public WebApiResponse Save(Trip Entity)
        {
            try
            {
                var manager = new TripManager();
                //出差添加前验证
                if (Entity.UIStatus == Enumerator.emUIStatus.New)
                {
                    var response = manager.ValidateBeforeSave(Entity, CurrentUserId);
                    if (response.RecordCount <= 0)
                    {
                        return response;
                    }
                }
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
        [Route("api/Trip/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new TripManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}