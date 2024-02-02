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
    /// 折旧运行
    /// </summary>
    [Authorize]
    public class DepreclationController : ApiControllerManager
    {


        /// <summary>
        /// 获取数据（）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Depreclation/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new DepreclationManager();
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
        [Route("api/Depreclation/Save")]
        public WebApiResponse Save(List<Depreclation> Entity)
        {
            try
            {
                var manager = new DepreclationManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}