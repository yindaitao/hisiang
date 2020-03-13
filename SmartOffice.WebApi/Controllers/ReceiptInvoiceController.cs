using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using MagicBox.Common.WebApi;
using static SmartOffice.Common;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 收款开票
    /// </summary>
    [Authorize]
    public class ReceiptInvoiceController : ApiControllerManager
    {

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/ReceiptInvoice/GetRecords")]
        public WebApiResponse GetReceiptInvoiceList(WebApiRequest request)
        {
            try
            {
                var manager = new ReceiptInvoiceManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取财务已支付的收款开票数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/ReceiptInvoice/GetOpenReceiptInvoiceList")]
        public WebApiResponse GetOpenReceiptInvoiceList(WebApiRequest request)
        {
            try
            {
                var manager = new ReceiptInvoiceManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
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
        [Route("api/ReceiptInvoice/Save")]
        public WebApiResponse Save(ReceiptInvoice Entity)
        {
            try
            {
                var manager = new ReceiptInvoiceManager();
                if (Entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    return manager.Save(Entity, CurrentUserId, emSaveMethod.Canceled);//作废处理
                }
                if (Entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.No && Entity.Closed == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && Entity.DocStatus == MagicBox.Core.Data.Enumerator.emDocStatus.Close)
                {
                    return manager.Save(Entity, CurrentUserId, emSaveMethod.Finish);//完结处理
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