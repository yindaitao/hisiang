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
    /// 报销类型
    /// </summary>
    [Authorize]
    public class CostTypeController : ApiControllerManager
    {


        /// <summary>
        /// 获取数据（支出类型）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/CostType/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new CostTypeManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
                //return manager.GetRecords(request);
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
        [Route("api/CostType/Save")]
        public WebApiResponse Save(IList<CostType> EntityList)
        {
            try
            {
                var manager = new CostTypeManager();
                return manager.Save(EntityList, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}