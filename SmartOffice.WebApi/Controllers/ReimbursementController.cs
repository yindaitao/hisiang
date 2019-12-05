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
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取财务已支付的报销数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Reimbursement/GetOpenReimbursementList")]
        public WebApiResponse GetOpenReimbursementList(WebApiRequest request)
        {
            try
            {
                var manager = new ReimbursementManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 获取当前用户的报销余额
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Reimbursement/GetReimbursementBalance")]
        public WebApiResponse GetReimbursementBalance()
        {
            try
            {
                var manager = new ReimbursementManager();
                return manager.GetReimburementBalance(CurrentUserId);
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
        [Route("api/Reimbursement/AutoReceipt")]
        public WebApiResponse AutoReceipt(Reimbursement Entity)
        {
            try
            {
                var manager = new ReimbursementManager();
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
        [Route("api/Reimbursement/Save")]
        public WebApiResponse Save(Reimbursement Entity)
        {
            try
            {
                var manager = new ReimbursementManager();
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