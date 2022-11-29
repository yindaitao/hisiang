using SmartOffice.BusinessLogic;
using MagicBox.BusinessLogic;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using MagicBox.Models;
using System.Threading.Tasks;
using System.Net;
using System.Net.Http;
using System.Configuration;
using System.Web;
using System.IO;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 组织结构
    /// </summary>
    [Authorize]
    public class OrganizationController : ApiControllerManager
    {

        /// <summary>
        /// 获取组织机构代码
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Organization/GetOrganizations")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new OrganizationManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取树形组织结构
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Organization/GetOrganizationTree")]
        public IList<OrganizationUser> GetOrganizationTree(WebApiRequest request)
        {
            try
            {
                return OrganizationManager.GetTreeOrganization(CurrentUserId, request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取树形组织结构(新)
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Organization/GetOrganizationTreeList")]
        public IList<OrganizationTreeList> GetOrganizationTreeList(GetOrgTreeRequest request)
        {
            try
            {
                return OrganizationManager.GetOrganizationTree(CurrentUserId, request.ParentId, request.IsWithUser);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取树形组织结构(存储过程)
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Organization/GetOrganizationTreeView")]
        public List<OrganizationManager.TreeModule> GetOrganizationTreeView()
        {
            try
            {
                return OrganizationManager.GetOrganizationTreeView(CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取树形组织结构By  ParentId
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Organization/GetOrganizationTreeByParentId")]
        public IList<OrganizationUser> GetOrganizationTreeByParentId([FromBody] string organizationCode)
        {
            try
            {
                return OrganizationManager.GetParent(CurrentUserId, organizationCode);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="uiEntity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Organization/Save")]
        public WebApiResponse Save(Organization Entity)
        {
            try
            {
                var manager = new OrganizationManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 组织架构  数据导入 
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Organization/ImportOrganizationData")]
        public async Task<WebApiResponse> ImportOrganizationData()
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion
            var tempFile = string.Empty;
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
                    var manager = new OrganizationManager();
                    return manager.ImportOrganizationData(CurrentUserId, tempFile);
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
    public class GetOrgTreeRequest
    {
        public string ParentId { get; set; }
        public string IsWithUser { get; set; }
    }
}