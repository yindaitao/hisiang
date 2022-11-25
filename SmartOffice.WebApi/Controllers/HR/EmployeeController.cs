using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using MagicBox.Models;
using MagicBox.BusinessLogic;
using System.Security.Cryptography;
using System.Text;
using System.Configuration;
using MagicBox.Download;
using System.Threading.Tasks;
using System.Net.Http;
using System.Net;
using MagicBox.Controllers;
using System.Web;
using System.IO;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 业务伙伴
    /// </summary>
    [Authorize]
    public class EmployeeController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Employee/GetRecords")]
        public WebApiResponse GetEmployeeList(WebApiRequest request)
        {
            try
            {
                var manager = new EmployeeManager();
                return manager.GetOnWorkEmployeeList(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Employee/GetEmployeeAccounts")]
        public WebApiResponse GetEmployeeAccounts(WebApiRequest request)
        {
            try
            {
                var manager = new EmployeeManager();
                return manager.GetEmployeeAccounts(request);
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
        [Route("api/Employee/Save")]
        public WebApiResponse Save(Employee Entity)
        {
            try
            {
                var manager = new EmployeeManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取默认密码
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Employee/GetDefaultPassword")]
        public WebApiResponse GetDefaultPassword()
        {
            try
            {
                return new WebApiResponse { RecordCount = 1, data = InitializeManager.GetInitKeyValue(BranchId, "InitPwd") };
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }
        }

        /// <summary>
        /// 导出功能
        /// </summary>
        /// <param name="ReportId"></param>
        /// <param name="pars"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Employee/DownLoad")]
        public DownloadResult DownLoad(WebApiRequest request)
        {
            try
            {
                var manager = new EmployeeManager();
                var stream = manager.DownLoad(request, CurrentUserId, Organization);
                var result = new DownloadResult(stream);
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 数据导入 亚飞特
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Employee/ImportEmployeeData")]
        public async Task<WebApiResponse> ImportEmployeeData()
        {
            var tempFile = string.Empty;
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion
            //文件存放的地址
            string filePath = ConfigurationManager.AppSettings["tempfiles"].ToString();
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
                    var varPath = CommonHelper.urlconvertor(fileInfo.FullName);
                    uploadFiles.Add(new uploadFile
                    {
                        filePath = varPath,//fileInfo.FullName,
                        fileSize = fileInfo.Length,
                        rawFileName = file.OldFileName,
                        newFileName = fileInfo.Name
                    });
                    tempFile = fileInfo.FullName;
                    var manager = new EmployeeManager();
                    return manager.ImportEmployeeData(CurrentUserId, tempFile);
                }
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = "文件不存在"
                };
            }
            catch (Exception e)
            {
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = e.Message
                };
            }
            finally
            {
                try
                {
                    if (string.IsNullOrEmpty(tempFile) == false)
                    {
                        if (File.Exists(tempFile))
                        {
                            File.Delete(tempFile);
                        }
                    }
                }
                catch { }
            }
        }

    }
}