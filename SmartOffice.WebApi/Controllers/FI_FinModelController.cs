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
    /// 财务类型
    /// </summary>
    [Authorize]
    public class FI_FinModelController : ApiControllerManager
    {
        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/FI_FinModel/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new FI_FinModelManager();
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
        [Route("api/FI_FinModel/GetRecords")]
        public WebApiResponse GetRecord(WebApiRequest request)
        {
            try
            {
                var manager = new FI_FinModelManager();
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
        [Route("api/FI_FinModel/Save")]
        public WebApiResponse Save(FI_FinModel Entity)
        {
            try
            {
                var manager = new FI_FinModelManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}