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
    /// 商机
    /// </summary>
    [Authorize]
    public class CaseController : ApiControllerManager
    {

        /// <summary>
        /// 线索转商机
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Case/ChanceToCase")]
        public WebApiResponse ChanceToCase([FromBody] int DocEntry)
        {
            try
            {
                var manager = new CaseManager();
                return manager.ChanceToCase(DocEntry, CurrentUserId);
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
        [Route("api/Case/GetRecords")]
        public WebApiResponse GetCaseList(WebApiRequest request)
        {
            try
            {
                var manager = new CaseManager();
                return manager.GetRecordsForCurrentUser(request, CurrentUserId);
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
        [Route("api/Case/Save")]
        public WebApiResponse Save(Case Entity)
        {
            try
            {
                var manager = new CaseManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}