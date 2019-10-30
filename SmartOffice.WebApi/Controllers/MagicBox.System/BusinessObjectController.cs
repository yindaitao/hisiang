using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 业务对象
    /// </summary>
    [Authorize]
    public class BusinessObjectController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="Object"></param>
        /// <returns></returns>
        [Zip]
        [Route("api/BusinessObject/GetBusinessObjects")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new BusinessObjectManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取需要审批的对象
        /// </summary>
        /// <param name="Object"></param>
        /// <returns></returns>
        [Zip]
        [Route("api/BusinessObject/GetApproveObjects")]
        [HttpPost]
        public WebApiResponse GetApproveObjects(WebApiRequest request)
        {
            try
            {
                var manager = new BusinessObjectManager();
                return manager.GetApproveObjects(request);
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
        [Route("api/BusinessObject/Save")]
        public WebApiResponse Save(IList<BusinessObject> Entity)
        {
            try
            {
                var manager = new BusinessObjectManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 删除
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/BusinessObject/Delete")]
        public int Delete(string ObjectCode)
        {
            try
            {
                var manager = new BusinessObjectManager();
                return manager.Delete(ObjectCode);
                
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}
