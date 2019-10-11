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
        /// 分摊批量上传人员验证
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/BusinessTravelRequest/PostFileCheckUserInfo")]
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
                    var manager = new BusinessTravelRequestManager();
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
                return manager.GetRecords(request);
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
        [Route("api/BusinessTravelRequest/Add")]
        public WebApiResponse Add(BusinessTravelRequest Entity)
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
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BusinessTravelRequest/ManagerAdd")]
        public WebApiResponse ManagerAdd(BusinessTravelRequest Entity)
        {
            try
            {
                var manager = new BusinessTravelRequestManager();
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
        [Route("api/BusinessTravelRequest/Update")]
        public WebApiResponse Update(BusinessTravelRequest Entity)
        {
            try
            {
                var manager = new BusinessTravelRequestManager();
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
        [Route("api/BusinessTravelRequest/Delete")]
        public WebApiResponse Delete(BusinessTravelRequest Entity)
        {
            try
            {
                var manager = new BusinessTravelRequestManager();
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
        [Route("api/BusinessTravelRequest/GetBusinessTravelRequests")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new BusinessTravelRequestManager();
                return manager.GetRecords(request, CurrentUserId);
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
        [Route("api/BusinessTravelRequest/GetBusinessTravelRequestDetail")]
        public WebApiResponse GetBusinessTravelRequestDetail(WebApiRequest request)
        {
            try
            {
                var manager = new BusinessTravelRequestManager();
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
