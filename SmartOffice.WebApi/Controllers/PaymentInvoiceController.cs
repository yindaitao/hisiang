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
    /// 付款开票
    /// </summary>
    [Authorize]
    public class PaymentInvoiceController : ApiControllerManager
    {


        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/PaymentInvoice/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new PaymentInvoiceManager();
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
        [Route("api/PaymentInvoice/GetRecords")]
        public WebApiResponse GetPaymentInvoiceList(WebApiRequest request)
        {
            try
            {
                var manager = new PaymentInvoiceManager();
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
        [Route("api/PaymentInvoice/Save")]
        public WebApiResponse Save(PaymentInvoice Entity)
        {
            try
            {
                var manager = new PaymentInvoiceManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}