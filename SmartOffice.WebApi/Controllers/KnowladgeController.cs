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
    /// 报销申请单
    /// </summary>
    [Authorize]
    public class KnowladgeController : ApiControllerManager
    {

        /// <summary>
        /// 获取数据（客户主数据）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]   
        [HttpPost]
        [Route("api/Knowladge/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new KnowladgeManager();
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
        [Route("api/Knowladge/Save")]
        public WebApiResponse Save(Knowladge Entity)
        {

            try
            {
                var manager = new KnowladgeManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Knowladge/ApproveingSave")]
        public WebApiResponse ApproveingSave(Knowladge Entity)
        {

            try
            {
                var manager = new KnowladgeManager();
                return manager.Save(Entity, CurrentUserId, null);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/Knowladge/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new KnowladgeManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}