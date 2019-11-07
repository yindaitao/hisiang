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
    /// 报销申请单
    /// </summary>
    [Authorize]
    public class RepaymentRequestController : ApiControllerManager
    {

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/RepaymentRequest/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new RepaymentRequestManager();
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
        [Route("api/RepaymentRequest/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new RepaymentRequestManager();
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
        [Route("api/RepaymentRequest/Save")]
        public WebApiResponse Save(RepaymentRequest Entity)
        {
            try
            {
                var manager = new RepaymentRequestManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/RepaymentRequest/ApproveingSave")]
        public WebApiResponse ApproveingSave(RepaymentRequest Entity)
        {
            try
            {
                var manager = new RepaymentRequestManager();
                return manager.ApproveingSave(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        #region
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/RepaymentRequest/ManagerAdd")]
        public WebApiResponse ManagerAdd(RepaymentRequest Entity)
        {
            try
            {
                var manager = new RepaymentRequestManager();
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
        [Route("api/RepaymentRequest/Update")]
        public WebApiResponse Update(RepaymentRequest Entity)
        {
            try
            {
                var manager = new RepaymentRequestManager();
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
        [Route("api/RepaymentRequest/Delete")]
        public WebApiResponse Delete(RepaymentRequest Entity)
        {
            try
            {
                var manager = new RepaymentRequestManager();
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
        [Route("api/RepaymentRequest/GetRepaymentRequestDetail")]
        public WebApiResponse GetRepaymentRequestDetail(WebApiRequest request)
        {
            try
            {
                var manager = new RepaymentRequestManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        #endregion
    }
}