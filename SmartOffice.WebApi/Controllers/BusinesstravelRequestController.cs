using MagicBox.Common.WebApi;
using MagicBox.Controllers;
using MagicBox.WebApi;
using SmartOffice.BusinessLogic;
using SmartOffice.BusinessLogic.Common;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using System.Web;
using System.Web.Http;
using static MagicBox.Controllers.UploadController;

namespace SmartOffice.WebApi.Controllers
{
    /// <summary>
    /// 差旅费申请单
    /// </summary>
    [Authorize]
    public class BusinessTravelRequestController : ApiControllerManager
    {
        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/BusinessTravelRequest/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new BusinessTravelRequestManager();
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
        [Route("api/BusinessTravelRequest/GetRecords")]
        public WebApiResponse GetBusinessTravelRequestList(WebApiRequest request)
        {
            try
            {
                var manager = new BusinessTravelRequestManager();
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
        [Route("api/BusinessTravelRequest/Save")]
        public WebApiResponse Save(BusinessTravelRequest Entity)
        {
            try
            {
                var manager = new BusinessTravelRequestManager();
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
        [Route("api/BusinessTravelRequest/ApproveingSave")]
        public WebApiResponse ApproveingSave(BusinessTravelRequest Entity)
        {
            try
            {
                var manager = new BusinessTravelRequestManager();
                return manager.ApproveingSave(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}
