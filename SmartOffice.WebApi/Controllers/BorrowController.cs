using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using static MagicBox.BusinessLogic.Common;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 报销
    /// </summary>
    [Authorize]
    public class BorrowController : ApiControllerManager
    {

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>   
        ///[Zip]
        [HttpPost]
        [Route("api/Borrow/GetRecords")]
        public WebApiResponse GetBorrowList(WebApiRequest request)
        {
            try
            {
                var manager = new BorrowManager();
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
        [Route("api/Borrow/Save")]
        public WebApiResponse Save(Borrow Entity)
        {
            try
            {
                var manager = new BorrowManager();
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
        /// 获取当前用户未清的借款余额
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Borrow/GetBorrowBalance")]
        public WebApiResponse GetBorrowBalance(WebApiRequest request)
        {
            try
            {
                var manager = new BorrowManager();
                return manager.GetBorrowBalance(CurrentUserId);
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
        /// <returns></returns>   
        ///[Zip]
        [HttpPost]
        [Route("api/Borrow/GetOpenBorrowList")]
        public WebApiResponse GetOpenBorrowList(WebApiRequest request)
        {
            try
            {
                var manager = new BorrowManager();
                return manager.GetOpenBorrowList(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }



        /// <summary>
        /// 获取冲销明细数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]   
        [HttpPost]
        [Route("api/Borrow/GetRepmentDetailRecords")]
        public WebApiResponse GetRepmentDetailRecords(WebApiRequest request)
        {
            try
            {
                var manager = new BorrowManager();
                return manager.GetRepmentDetailRecords(request);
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
        [Route("api/Borrow/GetBorrowDetail")]
        public WebApiResponse GetBorrowDetail(WebApiRequest request)
        {
            try
            {
                var manager = new BorrowManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 验证是否可冲销借款
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Borrow/CanRepaymentBorrow")]
        public WebApiResponse CanRepaymentBorrow(WebApiRequest request)
        {
            try
            {
                var manager = new BorrowManager();
                return manager.CanRepaymentBorrow(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


    }
}