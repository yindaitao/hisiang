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
    /// 单据日期字段
    /// </summary>
    [Authorize]
    public class BusinessObjectDateFieldController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BusinessObjectDateField/GetRecords")]
        public WebApiResponse GetRecord(WebApiRequest request)
        {
            try
            {
                var manager = new BusinessObjectDateFieldManager();
                return manager.GetRecords(request);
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
        [Route("api/BusinessObjectDateField/Save")]
        public WebApiResponse Save(BusinessObjectDateField Entity)
        {
            try
            {
                var manager = new BusinessObjectDateFieldManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}