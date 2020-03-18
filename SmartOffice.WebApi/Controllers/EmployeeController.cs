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
    public class EmployeeController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Employee/GetRecords")]
        public WebApiResponse GetEmployeeList(WebApiRequest request)
        {
            try
            {
                var manager = new EmployeeManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Employee/GetEmployeeAccounts")]
        public WebApiResponse GetEmployeeAccounts(WebApiRequest request)
        {
            try
            {
                var manager = new EmployeeManager();
                return manager.GetEmployeeAccounts(request);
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
        [Route("api/Employee/Save")]
        public WebApiResponse Save(Employee Entity)
        {
            try
            {
                var manager = new EmployeeManager();
                if (Entity.UIStatus == Enumerator.emUIStatus.New)
                {
                    manager.AddDefaultAuthorization(Entity, CurrentUserId);
                }
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}