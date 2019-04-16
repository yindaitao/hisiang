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
    /// 客户主数据
    /// </summary>
    [Authorize]
    public class LeaveRequestController : ApiControllerManager
    {


        /// <summary>
        /// 获取数据（客户主数据）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/LeaveRequest/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new LeaveManager();
                return manager.GetRecords(request, CurrentUserId);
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
        [Zip]
        [HttpPost]
        [Route("api/LeaveRequest/Save")]
        public WebApiResponse Save(Leave Entity)
        {
            try
            {
                var manager = new LeaveManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}