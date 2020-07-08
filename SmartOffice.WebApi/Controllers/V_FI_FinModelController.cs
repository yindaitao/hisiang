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
    public class V_FI_FinModelController : ApiControllerManager
    {
        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/V_FI_FinModel/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new V_FI_FinModelManager();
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
        [Route("api/V_FI_FinModel/GetRecords")]
        public WebApiResponse GetRecord(WebApiRequest request)
        {
            try
            {
                var manager = new V_FI_FinModelManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }



    }
}