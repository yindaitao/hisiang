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
    /// 差旅费申请单
    /// </summary>
    [Authorize]
    public class BusinesstravelRequestController : ApiControllerManager
    {
        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/BusinesstravelRequest/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new BusinesstravelRequestManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BusinesstravelRequest/GetRecords")]
        public WebApiResponse GetBusinesstravelRequestList(WebApiRequest request)
        {
            try
            {
                var manager = new BusinesstravelRequestManager();
                return manager.GetRecords(request);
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
        [Route("api/BusinesstravelRequest/Add")]
        public WebApiResponse Add(BusinesstravelRequest Entity)
        {
            try
            {
                var manager = new BusinesstravelRequestManager();
                return manager.Save(Entity, CurrentUserId);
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
        [Route("api/BusinesstravelRequest/ManagerAdd")]
        public WebApiResponse ManagerAdd(BusinesstravelRequest Entity)
        {
            try
            {
                var manager = new BusinesstravelRequestManager();
                return manager.ManagerSave(Entity, CurrentUserId);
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
        [Route("api/BusinesstravelRequest/Update")]
        public WebApiResponse Update(BusinesstravelRequest Entity)
        {
            try
            {
                var manager = new BusinesstravelRequestManager();
                return manager.Update(Entity, CurrentUserId);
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
        [Route("api/BusinesstravelRequest/Delete")]
        public WebApiResponse Delete(BusinesstravelRequest Entity)
        {
            try
            {
                var manager = new BusinesstravelRequestManager();
                return manager.Delete(Entity);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BusinesstravelRequest/GetBusinesstravelRequests")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new BusinesstravelRequestManager();
                return manager.GetRecords(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BusinesstravelRequest/GetBusinesstravelRequestDetail")]
        public WebApiResponse GetBusinesstravelRequestDetail(WebApiRequest request)
        {
            try
            {
                var manager = new BusinesstravelRequestManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}
