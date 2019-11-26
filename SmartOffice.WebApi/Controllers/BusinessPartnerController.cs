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
    /// 业务伙伴
    /// </summary>
    [Authorize]
    public class BusinessPartnerController : ApiControllerManager
    {

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/BusinessPartner/GetNewCode")]
        public string GetNewResourceId()
        {
            try
            {
                var manager = new BusinessPartnerManager();
                return manager.GetNewCode();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
                throw;
            }
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BusinessPartner/GetRecords")]
        public WebApiResponse GetBusinessPartnerList(WebApiRequest request)
        {
            try
            {
                var manager = new BusinessPartnerManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BusinessPartner/GetBusinessPartnerAccounts")]
        public WebApiResponse GetBusinessPartnerAccounts(WebApiRequest request)
        {
            try
            {
                var manager = new BusinessPartnerManager();
                return manager.GetBusinessPartnerAccounts(request);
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
        [Route("api/BusinessPartner/Save")]
        public WebApiResponse Save(BusinessPartner Entity)
        {
            try
            {
                var manager = new BusinessPartnerManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}