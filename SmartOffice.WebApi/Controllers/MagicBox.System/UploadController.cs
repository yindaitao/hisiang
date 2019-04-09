using MagicBox.Log;
using MagicBox.WebApi;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;
using System.Web;
using System.Web.Http;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 上传文件
    /// </summary>
    [Authorize]
    public class UploadController : ApiController
    {
        [Zip]
        [HttpPost]
        [Route("api/Upload/PostFile")]
        public async Task<HttpResponseMessage> PostFile()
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

                }
                return new HttpResponseMessage()
                {
                    Content = new StringContent(Newtonsoft.Json.JsonConvert.SerializeObject(uploadFiles))
                };
            }
            catch (Exception e)
            {
                Logger.Writer(e);
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, e);
            }
        }

        ///[Zip]
        [HttpPost]
        [Route("api/Upload/PostImage")]
        public async Task<HttpResponseMessage> PostImage()
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion
            //文件存放的地址
            string filePath = ConfigurationManager.AppSettings["ItemImages"].ToString();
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
                    //System.Web.Hosting.HostingEnvironment.MapPath("~/")
                    uploadFiles.Add(new uploadFile
                    {
                        filePath = varPath,
                        fileSize = fileInfo.Length,
                        rawFileName = file.OldFileName,
                        newFileName = fileInfo.Name
                    });

                }
                return new HttpResponseMessage()
                {
                    Content = new StringContent(Newtonsoft.Json.JsonConvert.SerializeObject(uploadFiles))
                };
            }
            catch (Exception e)
            {
                Logger.Writer(e);
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, e);
            }
        }
        //本地路径转换成URL相对路径
        private string urlconvertor(string imagesurl1)
        {
            string tmpRootDir = HttpContext.Current.Server.MapPath(System.Web.HttpContext.Current.Request.ApplicationPath.ToString());//获取程序根目录
            string imagesurl2 = imagesurl1.Replace(tmpRootDir, ""); //转换成相对路径
            imagesurl2 = imagesurl2.Replace(@"\", @"/");
            return imagesurl2;
        }
        //相对路径转换成服务器本地物理路径
        private string urlconvertorlocal(string imagesurl1)
        {
            string tmpRootDir = HttpContext.Current.Server.MapPath(System.Web.HttpContext.Current.Request.ApplicationPath.ToString());//获取程序根目录
            string imagesurl2 = tmpRootDir + imagesurl1.Replace(@"/", @"\"); //转换成绝对路径
            return imagesurl2;
        }

        private string getimagefullpath(string recpath)
        {
            return HttpContext.Current.Request.PhysicalApplicationPath + recpath.Replace(@"/", @"\");
        }
        public class uploadFile
        {
            public string filePath { get; set; }
            public long fileSize { get; set; }
            public string rawFileName { get; set; }
            public string newFileName { get; set; }
        }

        [Zip]
        [HttpPost]
        [Route("api/Upload/deleteFile")]
        public HttpResponseMessage deleteFile([FromBody]string filePath)
        {
            try
            {
                ////存在路径
                //var filePath = ConfigurationManager.ConnectionStrings["path"].ToString();
                //var file = filePath + "/" + filePath;
                //System.Threading.Thread.Sleep(2000);
                var file = filePath;// urlconvertorlocal(filePath);
                if (File.Exists(file)) File.Delete(file);

                return new HttpResponseMessage(HttpStatusCode.OK);
            }
            catch (Exception ex)
            {
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, ex);
            }
        }
        [Zip]
        [HttpPost]
        [Route("api/Upload/deleteImage")]
        public HttpResponseMessage deleteImage([FromBody]string filePath)
        {
            try
            {
                ////存在路径
                //var filePath = ConfigurationManager.ConnectionStrings["path"].ToString();
                //var file = filePath + "/" + filePath;
                //System.Threading.Thread.Sleep(2000);                
                var file = urlconvertorlocal(filePath);
                if (File.Exists(file)) File.Delete(file);

                return new HttpResponseMessage(HttpStatusCode.OK);
            }
            catch (Exception ex)
            {
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, ex);
            }
        }

        [HttpPost]
        [Route("api/Upload/appDeleteImage")]
        public HttpResponseMessage appDeleteImage(object filePath)
        {
            try
            {
                if (string.IsNullOrEmpty(filePath.ToString()))
                {
                    throw new Exception("file path is null");
                }
                var RequestParam = JsonConvert.DeserializeObject<deletefilepath>("{" + filePath.ToString().Replace("{", "").Replace("}", "").ToString() + "}");
                var file = getimagefullpath(RequestParam.path);
                if (File.Exists(file)) File.Delete(file);

                return new HttpResponseMessage(HttpStatusCode.OK);
            }
            catch (Exception ex)
            {
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, ex);
            }
        }

        private void createFile(int index, string filePath, string name, string fileName)
        {
            for (var i = 0; i <= index; i++)
            {
                var partFileName = filePath + "\\[" + i.ToString() + "]" + name;

                using (var sr = new FileStream(partFileName, FileMode.Open))
                {

                    var bytes = new byte[1024];
                    var rnt = sr.Read(bytes, 0, bytes.Length);
                    while (rnt != 0)
                    {
                        using (var fs = new FileStream(fileName, FileMode.Append))
                        {
                            fs.Write(bytes, 0, bytes.Length);
                            fs.Flush();
                            fs.Close();
                        }
                        rnt = sr.Read(bytes, 0, bytes.Length);
                    }
                    sr.Close();
                }

                //System.IO.File.Delete(partFileName);
            }
        }

        public class FileHandlingProvider : MultipartFormDataStreamProvider
        {
            public string FilePath { get; private set; }
            public FileHandlingProvider(string rootPath) : base(rootPath)
            {
                FilePath = rootPath;
            }
            public override string GetLocalFileName(HttpContentHeaders headers)
            {
                //扩展名
                var Extension = Path.GetExtension(headers.ContentDisposition.FileName.Replace("\"", string.Empty));
                //客户端文件全名
                var fileFullName = headers.ContentDisposition.FileName.Replace("\"", string.Empty);

                return fileFullName;
            }
        }
    }

    public class deletefilepath
    {
        public string path { get; set; }
    }
}