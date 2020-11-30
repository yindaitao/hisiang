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
    /// 客户
    /// </summary>
    [Authorize]
    public class CustomerController : ApiControllerManager
    {

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Customer/GetNewCode")]
        public string GetNewResourceId()
        {
            try
            {
                var manager = new CustomerManager();
                return manager.GetNewCode();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
                throw;
            }
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Customer/GetRecords")]
        public WebApiResponse GetCustomerList(WebApiRequest request)
        {
            try
            {
                var manager = new CustomerManager();
                return manager.GetCustomerList(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据_无权限
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Customer/GetRecords_NoAu")]
        public WebApiResponse GetCustomer_NoAu(WebApiRequest request)
        {
            try
            {
                var manager = new CustomerManager();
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
        [Route("api/Customer/GetCustomerAccounts")]
        public WebApiResponse GetCustomerAccounts(WebApiRequest request)
        {
            try
            {
                var manager = new CustomerManager();
                return manager.GetCustomerAccounts(request);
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
        [Route("api/Customer/Save")]
        public WebApiResponse Save(Customer Entity)
        {
            try
            {
                var manager = new CustomerManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 验证是否有请求数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Route("api/Customer/CustCodeEventRequest")]
        [HttpPost]
        public WebApiResponse CustCodeEventRequest(CustomerRqParam Entity)
        {
            try
            {
                var manager = new CustomerManager();
                return manager.CustCodeEventRequest(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
    
}