using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers
{
    /// <summary>
    /// 差旅费
    /// </summary>
    [Authorize]
    public class BusinesstravelController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据（报销类型）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Businesstravel/GetRecords")]
        public WebApiResponse GetBusinesstravelList(WebApiRequest request)
        {
            try
            {
                var manager = new BusinesstravelManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取当前用户的差旅报销余额
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Businesstravel/GetBuainessTravelBalance")]
        public WebApiResponse GetBuainessTravelBalance(WebApiRequest request)
        {
            try
            {
                var manager = new BusinesstravelManager();
                return manager.GetBuainessTravelBalance(CurrentUserId);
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
        [Route("api/Businesstravel/Save")]
        public WebApiResponse Save(Businesstravel Entity)
        {
            try
            {
                var manager = new BusinesstravelManager();
                if (Entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    return manager.Save(Entity, CurrentUserId, 1);//作废处理
                }
                if (Entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.No && Entity.Closed == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && Entity.DocStatus == MagicBox.Core.Data.Enumerator.emDocStatus.Close)
                {
                    return manager.Save(Entity, CurrentUserId, 2);//完结处理
                }
                return manager.Save(Entity, CurrentUserId);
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
        [Route("api/Businesstravel/GetBusinesstravels")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new BusinesstravelManager();
                return manager.GetRecords(request);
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
        [Route("api/Businesstravel/GetBusinesstravelDetail")]
        public WebApiResponse GetBusinesstravelDetail(WebApiRequest request)
        {
            try
            {
                var manager = new BusinesstravelManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}
