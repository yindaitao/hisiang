using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using SmartOffice.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers.MagicBox.System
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
                var result= manager.GetRecords(request);
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}