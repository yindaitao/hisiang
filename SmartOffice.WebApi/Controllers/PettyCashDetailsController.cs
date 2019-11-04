using SmartOffice.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using SmartOffice.Models;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 备用金明细
    /// </summary>
    [Authorize]
    public class PettyCashDetailsController : ApiControllerManager
    {

        /// <summary>
        /// 获取数据（客户主数据）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]   
        [HttpPost]
        [Route("api/PettyCashDetails/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new PettyCashDetailsManager();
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
        [Route("api/PettyCashDetails/Save")]
        [HttpPost]
        public WebApiResponse Save(PettyCashDetails Entity)
        {
            try
            {
                var manager = new PettyCashDetailsManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        [Route("api/PettyCashDetails/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new PettyCashDetailsManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}