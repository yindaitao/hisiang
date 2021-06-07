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
    /// 出纳
    /// </summary>
    [Authorize]
    public class CashController : ApiControllerManager
    {
        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/Cash/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new CashManager();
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
        [Route("api/Cash/GetCashList")]
        public WebApiResponse GetCashList(WebApiRequest request)
        {
            try
            {
                var manager = new CashManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 宁波银行付款
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        [Route("api/Cash/NbBankCash")]
        [HttpPost]
        public WebApiResponse NbBankPayment(Cash entity)
        {
            try
            {
                var manager = new CashManager();
                return manager.BankPayment(entity, Convert.ToInt32(User.Identity.Name));
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 取消宁波银行付款
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        [Route("api/Cash/CancelNbCash")]
        [HttpPost]
        public WebApiResponse CancelNbCash([FromBody] int DocEntry)
        {
            try
            {
                var manager = new CashManager();
                return manager.CancelNbCash(DocEntry, Convert.ToInt32(User.Identity.Name));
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
        [Route("api/Cash/Save")]
        public WebApiResponse Save(Cash Entity)
        {
            try
            {
                var manager = new CashManager();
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
        /// 获取需要付款的单据
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Cash/GetOpenOrder")]
        public WebApiResponse GetOpenOrder(WebApiRequest request)
        {
            try
            {
                var manager = new CashManager();
                return manager.GetOpenOrder(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取银行水单
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Cash/GetReceipBankResult")]
        public WebApiResponse GetReceipBank(Cash Entity)
        {
            try
            {
                var files = System.Configuration.ConfigurationManager.AppSettings["files"].ToString();
                var folder = System.Web.HttpContext.Current.Request.PhysicalApplicationPath + files;
                var manager = new CashManager();
                return manager.GetReceiptBankDoc(Entity, folder);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}