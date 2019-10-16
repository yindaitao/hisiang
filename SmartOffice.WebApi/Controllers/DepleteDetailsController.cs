using SmartOffice.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using SmartOffice.Models;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 备用金明细
    /// </summary>
    [Authorize]
    public class DepleteDetailsController : ApiControllerManager
    {

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]   
        [HttpPost]
        [Route("api/DepleteDetails/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new DepleteDetailsManager();
                return manager.GetRecordsForCurrentUser(request, CurrentUserId);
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
        [Route("api/DepleteDetails/Save")]
        public WebApiResponse Save(DepleteDetails Entity)
        {

            try
            {
                var manager = new DepleteDetailsManager();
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
        [Route("api/DepleteDetails/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new DepleteDetailsManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}