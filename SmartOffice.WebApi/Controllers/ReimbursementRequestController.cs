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
        /// 分摊批量上传人员验证
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/ReimbursementRequest/PostFileCheckUserInfo")]
        public async Task<WebApiResponse> PostFileCheckUserInfo()
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion
            //文件存放的地址
            string filePath = ConfigurationManager.AppSettings["files"].ToString();
            filePath = HttpContext.Current.Request.PhysicalApplicationPath + filePath;
            var provider = new MyStreamProvider(filePath);
            try
            {
                // Read the form data and return an async task.
                await Request.Content.ReadAsMultipartAsync(provider);

                var uploadFiles = new List<uploadFile>();

                // This illustrates how to get the file names for uploaded files.
                for (int i = 0; i < provider.FileData.Count; i++)
                {
                    var file = new MyMultipartFileData(provider.FileData[i].Headers, provider.FileData[i].LocalFileName);
                    string fileName = file.LocalFileName;

                    var fileInfo = new FileInfo(file.LocalFileName);
                    var varPath = urlconvertor(fileInfo.FullName);
                    uploadFiles.Add(new uploadFile
                    {
                        filePath = varPath,//fileInfo.FullName,
                        fileSize = fileInfo.Length,
                        rawFileName = file.OldFileName,
                        newFileName = fileInfo.Name
                    });
                    var manager = new ReimbursementRequestManager();
                    var list = manager.GetFullUserInfo(fileInfo.FullName);
                    return new WebApiResponse()
                    {
                        RecordCount = list.Count,
                        data = list
                    };

                }
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = null
                };
            }
            catch (Exception e)
            {
                //throw new MyHttpException(e);
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = e.Message
                };
            }
        }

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
        [Route("api/ReimbursementRequest/Add")]
        public WebApiResponse Add(ReimbursementRequest Entity)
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
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/ReimbursementRequest/ManagerAdd")]
        public WebApiResponse ManagerAdd(ReimbursementRequest Entity)
        {
            try
            {
                var manager = new ReimbursementRequestManager();
                return manager.ManagerSave(Entity, CurrentUserId);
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
        [Route("api/ReimbursementRequest/Update")]
        public WebApiResponse Update(ReimbursementRequest Entity)
        {
            try
            {
                var manager = new ReimbursementRequestManager();
                return manager.Update(Entity, CurrentUserId);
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
        [Route("api/ReimbursementRequest/Delete")]
        public WebApiResponse Delete(ReimbursementRequest Entity)
        {
            try
            {
                var manager = new ReimbursementRequestManager();
                return manager.Delete(Entity);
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
        [Route("api/ReimbursementRequest/GetReimbursementRequests")]
        public WebApiResponse GetRecords(WebApiRequest request)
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
        /// 获取正在审批中的单据数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/ReimbursementRequest/GetIsApprovingReimbursementRequests")]
        public WebApiResponse GetIsApprovingReimbursementRequests(WebApiRequest request)
        {
            try
            {
                var manager = new ReimbursementRequestManager();
                return manager.GetRecordsIsApproving(request, CurrentUserId);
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
        [Route("api/ReimbursementRequest/GetReimbursementRequestDetail")]
        public WebApiResponse GetReimbursementRequestDetail(WebApiRequest request)
        {
            try
            {
                var manager = new ReimbursementRequestManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        private string urlconvertor(string imagesurl1)
        {
            string tmpRootDir = HttpContext.Current.Server.MapPath(System.Web.HttpContext.Current.Request.ApplicationPath.ToString());//获取程序根目录
            string imagesurl2 = imagesurl1.Replace(tmpRootDir, ""); //转换成相对路径
            imagesurl2 = imagesurl2.Replace(@"\", @"/");
            return imagesurl2;
        }

    }
}