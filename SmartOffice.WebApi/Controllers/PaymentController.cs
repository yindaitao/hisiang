using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using static SmartOffice.Common;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 付款
    /// </summary>
    [Authorize]
    public class PaymentController : ApiControllerManager
    {
        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/Payment/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new PaymentManager();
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
        [Route("api/Payment/GetPaymentList")]
        public WebApiResponse GetPaymentList(WebApiRequest request)
        {
            try
            {
                var manager = new PaymentManager();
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
        [Route("api/Payment/Save")]
        public WebApiResponse Save(Payment Entity)
        {
            try
            {
                var manager = new PaymentManager();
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


        /// <summary>
        /// 保存发票信息
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Payment/SaveInvoice")]
        public WebApiResponse SaveInvoice(Payment Entity)
        {
            try
            {
                var manager = new PaymentManager();
                return manager.SaveInvoice(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取需要付款的单据
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Payment/GetOpenOrder")]
        public WebApiResponse GetOpenOrder(WebApiRequest request)
        {
            try
            {
                var manager = new PaymentManager();
                return manager.GetOpenOrder(request , CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        
    }
}