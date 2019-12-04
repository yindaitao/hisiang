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
        /// 公司内部自动生成收款单
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId">当前用户</param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Payment/AutoReceipt")]
        public WebApiResponse AutoReceipt(Payment Entity, int currentUserId)
        {
            try
            {
                var manager = new PaymentManager();
                return manager.AutoReceipt(Entity, CurrentUserId);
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


    }
}