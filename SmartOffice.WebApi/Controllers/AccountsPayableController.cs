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
    /// 应付款单
    /// </summary>
    [Authorize]
    public class AccountsPayableController : ApiControllerManager
    {

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]   
        [HttpPost]
        [Route("api/AccountsPayable/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new AccountsPayableManager();
                if (CurrentUserId == 28)
                {
                    return manager.GetRecordsForCompany(request, CurrentUserId);
                }
                else {
                    return manager.GetRecordsForCurrentUser(request, CurrentUserId);
                }
                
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
        [Route("api/AccountsPayable/Save")]
        public WebApiResponse Save(AccountsPayable Entity)
        {

            try
            {
                var manager = new AccountsPayableManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/AccountsPayable/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new AccountsPayableManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取当前用户未清的余额
        /// </summary>
        /// <param name="Creator"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/AccountsPayable/GetAccountsPayableBalance")]
        public WebApiResponse GetAccountsPayableBalance([FromBody] String Creator)
        {
            try
            {
                var manager = new AccountsPayableManager();
                if (!string.IsNullOrEmpty(Creator))
                {
                    return manager.GetAccountsPayableBalance(Convert.ToInt32(Creator));
                }
                else
                {
                    return manager.GetAccountsPayableBalance(CurrentUserId);
                }

            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取当前用户未清的数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="Creator"></param>
        /// <returns></returns>   
        ///[Zip]
        [HttpPost]
        [Route("api/AccountsPayable/GetOpenAccountsPayableList")]
        public WebApiResponse GetOpenAccountsPayableList(WebApiRequest request)
        {
            try
            {
                var manager = new AccountsPayableManager();
                return manager.GetOpenAccountsPayableList(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}