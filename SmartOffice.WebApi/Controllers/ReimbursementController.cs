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
    /// 报销
    /// </summary>
    [Authorize]
    public class ReimbursementController : ApiControllerManager
    {


        /// <summary>
        /// 获取数据（报销类型）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Reimbursement/GetRecords")]
        public WebApiResponse GetReimbursementList(WebApiRequest request)
        {
            try
            {
                var manager = new ReimbursementManager();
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
        [Route("api/Reimbursement/Save")]
        public WebApiResponse Save(Reimbursement Entity)
        {
            try
            {
                var manager = new ReimbursementManager();
                return manager.Save(Entity, CurrentUserId);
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
        [Route("api/Reimbursement/GetReimbursements")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new ReimbursementManager();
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
        [Route("api/Reimbursement/GetReimbursementDetail")]
        public WebApiResponse GetReimbursementDetail(WebApiRequest request)
        {
            try
            {
                var manager = new ReimbursementManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


    }
}