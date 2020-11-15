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
    /// 预付款
    /// </summary>
    [Authorize]
    public class PePrePaymentController : ApiControllerManager
    {

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>   
        ///[Zip]
        [HttpPost]
        [Route("api/PePrePayment/GetRecords")]
        public WebApiResponse GetPePrePaymentList(WebApiRequest request)
        {
            try
            {
                var manager = new PePrePaymentManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取当前用户未清的借款余额
        /// </summary>
        /// <param name="Creator"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/PePrePayment/GetPrepayBalance")]
        public WebApiResponse GetPrepayBalance(String InvCompany, String BPCode)
        {
            try
            {
                var manager = new PePrePaymentManager();
                return manager.GetPrepayBalance(InvCompany,BPCode);

            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取当前用户未清的借款数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="Creator"></param>
        /// <returns></returns>   
        ///[Zip]
        [HttpPost]
        [Route("api/PePrePayment/GetOpenPrepayList")]
        public WebApiResponse GetOpenPrepayList(WebApiRequest request)
        {
            try
            {
                var manager = new PePrePaymentManager();
                return manager.GetOpenPrepayList(request, CurrentUserId);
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
        [Route("api/PePrePayment/Save")]
        public WebApiResponse Save(PePrePayment Entity)
        {
            try
            {
                var manager = new PePrePaymentManager();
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