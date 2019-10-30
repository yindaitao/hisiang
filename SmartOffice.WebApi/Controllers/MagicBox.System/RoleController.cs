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
    /// 角色
    /// </summary>
    public class RoleController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Role/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new RoleManager();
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
        [Route("api/Role/Save")]
        public WebApiResponse Save(IList<Role> Entity)
        {
            try
            {
                var manager = new RoleManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        //[HttpPost]
        //[Route("api/Role/Delete")]
        //public WebApiResponse Delete(IList<Role> Entity)
        //{
        //    try
        //    {
        //        var manager = new RoleManager();
        //        return manager.Delete(Entity, CurrentUserId);
        //    }
        //    catch (Exception ex)
        //    {
        //        throw new MyHttpException(ex);
        //    }
        //}
    }
}