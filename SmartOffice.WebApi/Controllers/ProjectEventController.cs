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
    /// 项目事件
    /// </summary>
    [Authorize]
    public class ProjectEventController : ApiControllerManager
    {

        ///// <summary>
        ///// 返回一个新的编码
        ///// </summary>
        ///// <returns></returns>
        //[Zip]
        //[HttpPost]
        //[Route("api/ProjectEvent/GetNewCode")]
        //public string GetNewResourceId()
        //{
        //    try
        //    {
        //        var manager = new ProjectEventManager();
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
        [Route("api/ProjectEvent/GetRecords")]
        public WebApiResponse GetProjectEventList(WebApiRequest request)
        {
            try
            {
                var manager = new ProjectEventManager();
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
        //[Route("api/ProjectEvent/GetProjectEventAccounts")]
        //public WebApiResponse GetProjectEventAccounts(WebApiRequest request)
        //{
        //    try
        //    {
        //        var manager = new ProjectEventManager();
        //        return manager.GetProjectEventAccounts(request);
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
        [Route("api/ProjectEvent/Save")]
        public WebApiResponse Save(ProjectEvent Entity)
        {
            try
            {
                var manager = new ProjectEventManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}