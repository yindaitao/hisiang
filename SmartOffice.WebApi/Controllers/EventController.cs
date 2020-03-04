using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 业务伙伴
    /// </summary>
    [Authorize]
    public class EventController : ApiControllerManager
    {

        ///// <summary>
        ///// 返回一个新的编码
        ///// </summary>
        ///// <returns></returns>
        //[Zip]
        //[HttpPost]
        //[Route("api/Event/GetNewCode")]
        //public string GetNewResourceId()
        //{
        //    try
        //    {
        //        var manager = new EventManager();
        //        return manager.GetNewCode();
        //    }
        //    catch (Exception ex)
        //    {
        //        throw new MyHttpException(ex);
        //        throw;
        //    }
        //}

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Event/GetRecords")]
        public WebApiResponse GetEventList(WebApiRequest request)
        {
            try
            {
                var manager = new EventManager();
                return manager.GetRecordsForCurrentUser(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        ///// <summary>
        ///// 获取账户信息
        ///// </summary>
        ///// <param name="request"></param>
        ///// <returns></returns>
        /////[Zip]
        //[HttpPost]
        //[Route("api/Event/GetEventAccounts")]
        //public WebApiResponse GetEventAccounts(WebApiRequest request)
        //{
        //    try
        //    {
        //        var manager = new EventManager();
        //        return manager.GetEventAccounts(request);
        //    }
        //    catch (Exception ex)
        //    {
        //        throw new MyHttpException(ex);
        //    }
        //}

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Event/Save")]
        public WebApiResponse Save(Event Entity)
        {
            try
            {
                var manager = new EventManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}