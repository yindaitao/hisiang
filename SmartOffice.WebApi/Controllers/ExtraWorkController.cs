using MagicBox.Common.WebApi;
using MagicBox.Download;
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
    /// 加班
    /// </summary>
    public class ExtraWorkController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Route("api/ExtraWork/GetRecords")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new ExtraWorkManager();
                return manager.APIController(request, CurrentUserId, "ExtraWork", "CreatorId", "UserId");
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
        [Route("api/ExtraWork/Save")]
        [HttpPost]
        public WebApiResponse Save(ExtraWork Entity)
        {
            try
            {
                var manager = new ExtraWorkManager();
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
        [Route("api/ExtraWork/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new ExtraWorkManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 导出功能
        /// </summary>
        /// <param name="ReportId"></param>
        /// <param name="pars"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/ExtraWork/DownLoad")]
        public DownloadResult DownLoad(WebApiRequest request)
        {
            try
            {
                var manager = new ExtraWorkManager();
                var stream = manager.DownLoad(request, CurrentUserId, Organization);
                var result = new DownloadResult(stream);
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}