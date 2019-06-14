using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using SmartOffice.Utilities;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 报销类型
    /// </summary>
    [Authorize]
    public class DataDictionaryDetailController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据（报销类型）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/DataDictionaryDetail/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            var manager = new DataDictionaryDetailManager();
            return manager.GetMaxDocEntry("Base_DataDictionaryDetail");
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/DataDictionaryDetail/GetRecords")]
        public WebApiResponse GetCustomerList(WebApiRequest request)
        {
            try
            {
                var manager = new DataDictionaryDetailManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据(通过Category)
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/DataDictionaryDetail/GetRecordsByCategory")]
        public WebApiResponse GetRecordsByCategory(WebApiRequest request)
        {
            try
            {
                var manager = new DataDictionaryDetailManager();
                return manager.GetRecordsByCategory(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 删除数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/DataDictionaryDetail/DeleteItem")]
        public WebApiResponse DeleteItem(WebApiRequest request)
        {
            try
            {
                var manager = new DataDictionaryDetailManager();
                return manager.DeleteItem(request);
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
        [Route("api/DataDictionaryDetail/Save")]
        public WebApiResponse Save(Base_DataDictionaryDetail Entity)
        {
            try
            {
                var manager = new DataDictionaryDetailManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}