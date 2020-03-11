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
    /// 收款开票申请
    /// </summary>
    [Authorize]
    public class ReceiptInvoiceRequestController : ApiControllerManager
    {
        

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/ReceiptInvoiceRequest/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new ReceiptInvoiceRequestManager();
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
        [Route("api/ReceiptInvoiceRequest/GetRecords")]
        public WebApiResponse GetReceiptInvoiceRequestList(WebApiRequest request)
        {
            try
            {
                var manager = new ReceiptInvoiceRequestManager();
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
        [Route("api/ReceiptInvoiceRequest/Save")]
        public WebApiResponse Save(ReceiptInvoiceRequest Entity)
        {
            try
            {
                var manager = new ReceiptInvoiceRequestManager();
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
        [Route("api/ReceiptInvoiceRequest/ApproveingSave")]
        public WebApiResponse ApproveingSave(ReceiptInvoiceRequest Entity)
        {
            try
            {
                var manager = new ReceiptInvoiceRequestManager();
                return manager.ApproveingSave(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}