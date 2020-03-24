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
    /// 薪酬方案
    /// </summary>
    [Authorize]
    public class SalarySolutionController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/SalarySolution/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new SalarySolutionManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据NotCompanyId
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/SalarySolution/GetRecordsNoCompanyId")]
        public WebApiResponse GetRecordsNoCompanyId(WebApiRequest request)
        {
            try
            {
                var manager = new SalarySolutionManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 根据权限用户获取薪资方案记录
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/SalarySolution/GetRecordsByAuthor")]
        public WebApiResponse GetRecordsByAuthor(WebApiRequest request)
        {
            try
            {
                var manager = new SalarySolutionManager();
                return manager.GetRecordsByAuthor(request, CurrentUserId);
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
        [Route("api/SalarySolution/Save")]
        [HttpPost]
        public WebApiResponse Save(SalarySolution Entity)
        {
            try
            {
                var manager = new SalarySolutionManager();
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
        [Route("api/SalarySolution/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new SalarySolutionManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}