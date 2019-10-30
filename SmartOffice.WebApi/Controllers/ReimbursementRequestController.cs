using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using System.Threading.Tasks;
using System.Net.Http;
using System.Net;
using System.Configuration;
using System.Web;
using MagicBox.Controllers;
using static MagicBox.Controllers.UploadController;
using System.IO;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 报销申请单
    /// </summary>
    [Authorize]
    public class ReimbursementRequestController : ApiControllerManager
    {

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/ReimbursementRequest/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new ReimbursementRequestManager();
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
        [Route("api/ReimbursementRequest/GetRecords")]
        public WebApiResponse GetReimbursementRequestList(WebApiRequest request)
        {
            try
            {
                var manager = new ReimbursementRequestManager();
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
        [Route("api/ReimbursementRequest/Save")]
        public WebApiResponse Save(ReimbursementRequest Entity)
        {
            try
            {
                var manager = new ReimbursementRequestManager();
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
        [Route("api/ReimbursementRequest/ApproveingSave")]
        public WebApiResponse ApproveingSave(ReimbursementRequest Entity)
        {
            try
            {
                var manager = new ReimbursementRequestManager();
                return manager.Save(Entity, CurrentUserId, null);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        //private string urlconvertor(string imagesurl1)
        //{
        //    string tmpRootDir = HttpContext.Current.Server.MapPath(System.Web.HttpContext.Current.Request.ApplicationPath.ToString());//获取程序根目录
        //    string imagesurl2 = imagesurl1.Replace(tmpRootDir, ""); //转换成相对路径
        //    imagesurl2 = imagesurl2.Replace(@"\", @"/");
        //    return imagesurl2;
        //}

    }
}