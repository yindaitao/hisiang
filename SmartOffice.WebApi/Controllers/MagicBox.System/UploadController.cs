using MagicBox.BusinessLogic;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using MagicBox.WebApi;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Diagnostics;
using System.IO;
using System.Linq;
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
    public class UploadController : ApiControllerManager
    {
        #region upload
        /// <summary>
        /// 匿名上传文件
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [AllowAnonymous]
        [Route("api/Upload/File")]
        public async Task<HttpResponseMessage> AnonymousFile()
        {
            try
            {
                #region check
                var code = System.Web.HttpContext.Current.Request.QueryString["code"];
                if (string.IsNullOrEmpty(code))
                {
                    throw new HttpResponseException(HttpStatusCode.NotFound);
                }

                //检查code值是否在数据库中存在
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "Code";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = code;
                var parser = new BusinessObjectParser();
                var result = parser.Search<ITempFilePath>(cri);
                if (result.ResultFlag == false)
                {
                    throw new HttpResponseException(new HttpResponseMessage
                    {
                        StatusCode = HttpStatusCode.NotFound,
                        Content = new StringContent(result.ResultMessage)
                    });
                }
                var tfp = result.BusinessObjects.FirstOrDefault();
                if (tfp == null)
                {
                    throw new HttpResponseException(new HttpResponseMessage
                    {
                        StatusCode = HttpStatusCode.NotFound,
                        Content = new StringContent("临时文件不存在")
                    });
                }

                // Check if the request contains multipart/form-data.
                if (Request.Content.IsMimeMultipartContent() == false)
                {
                    throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
                }
                #endregion
                //文件存放的地址
                var myfp = GetFilePath();
                var provider = new MyStreamProvider(myfp.filePath);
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
                    #region 保存文件路径到临时文件
                    tfp.FilePath = uploadFiles[0].filePath;
                    tfp.FileName = uploadFiles[0].rawFileName;
                    var resultSave = parser.Save<ITempFilePath>(tfp);
                    #endregion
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
            catch (Exception ex)
            {
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, ex);
            }
        }

        /// <summary>
        /// 上传任意文件
        /// </summary>
        /// <returns></returns>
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
            var myfp = GetFilePath();
            var provider = new MyStreamProvider(myfp.filePath);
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

        /// <summary>
        /// 上传图片
        /// </summary>
        /// <returns></returns>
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
            var myfp = GetFilePath();
            var provider = new MyStreamProvider(myfp.filePath);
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

        [Zip]
        [HttpPost]
        [Route("api/Upload/PostWangImage")]
        public async Task<wangImgUpload> PostWangImage()
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion
            //文件存放的地址
            var myfp = GetFilePath();
            var provider = new MyStreamProvider(myfp.filePath);
            try
            {
                // Read the form data and return an async task.
                await Request.Content.ReadAsMultipartAsync(provider);

                var uploadFiles = new List<uploadFile>();
                List<string> ImgURLArr = new List<string>();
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
                    //相对路径
                    var filePath = ConfigurationManager.AppSettings["files"].ToString() + "\\" + myfp.folder + "\\";
                    ImgURLArr.Add(filePath + fileInfo.Name);
                }
                wangImgUpload wangImgUpload = new wangImgUpload();
                wangImgUpload.errno = 0;
                wangImgUpload.data = ImgURLArr;
                Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(wangImgUpload));
                return wangImgUpload;
            }
            catch (Exception e)
            {
                Logger.Writer(e);
                return new wangImgUpload();
            }
        }

        /// <summary>
        /// 上传外部审批单据的程序集（Dll）存放的位置
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Upload/ExternalDlls")]
        public async Task<HttpResponseMessage> ExternalDlls()
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion
            //文件存放的地址
            var filePath = AppDomain.CurrentDomain.BaseDirectory + "\\ExternalDlls\\" + BranchId;
            var provider = new MyStreamOldFileProvider(filePath);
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


        /// <summary>
        /// 上传发票
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Upload/invoice")]
        public async Task<HttpResponseMessage> invoice()
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion
            //文件存放的地址
            var myfp = GetFilePath();
            var provider = new MyStreamProvider(myfp.filePath);
            try
            {
                // Read the form data and return an async task.
                await Request.Content.ReadAsMultipartAsync(provider);

                invoiceUploadFile resultEntity = null;
                // This illustrates how to get the file names for uploaded files.
                for (int i = 0; i < provider.FileData.Count; i++)
                {
                    var file = new MyMultipartFileData(provider.FileData[i].Headers, provider.FileData[i].LocalFileName);
                    string fileName = file.LocalFileName;

                    var fileInfo = new FileInfo(file.LocalFileName);
                    var varPath = urlconvertor(fileInfo.FullName);
                    string invoiceResultString = ImageParser(fileInfo.FullName, provider.Extension);
                    resultEntity = new invoiceUploadFile
                    {
                        filePath = varPath,//fileInfo.FullName,
                        fileSize = fileInfo.Length,
                        rawFileName = file.OldFileName,
                        newFileName = fileInfo.Name,
                        invoiceResult = invoiceResultString
                    };
                }

                return new HttpResponseMessage()
                {
                    Content = new StringContent(Newtonsoft.Json.JsonConvert.SerializeObject(resultEntity))
                };
            }
            catch (Exception e)
            {
                Logger.Writer(e);
                return Request.CreateErrorResponse(HttpStatusCode.BadRequest, e);
            }
        }


        public static string ImageParser(string filePath, string extension)
        {
            var invoiceResultString = string.Empty;
            if (ConfigurationManager.AppSettings["isInvoiceImageParser"] != null && Convert.ToBoolean(ConfigurationManager.AppSettings["isInvoiceImageParser"]))
            {
                filePath = UploadController.urlconvertorlocal(filePath);
                var base64String = string.Empty;
                if (extension.Contains("pdf"))
                {
                    var image = MagicBox.InvoiceParserSerivces.ConvertEx.PDFToImage(filePath);
                    base64String = MagicBox.InvoiceParserSerivces.ConvertEx.getFileBase64(image);
                }
                if (extension.Contains("png") || extension.Contains("jpg") || extension.Contains("jpeg") || extension.Contains("bmp"))
                {
                    base64String = MagicBox.InvoiceParserSerivces.ConvertEx.getFileBase64(filePath);
                }
                invoiceResultString = MagicBox.InvoiceParserSerivces.InvoiceParser.ImageForBase64String(base64String);
            }
            return invoiceResultString;
        }

        #endregion

        #region delete

        [Zip]
        [HttpPost]
        [Route("api/Upload/deleteFile")]
        public HttpResponseMessage deleteFile([FromBody]string filePath)
        {
            try
            {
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

        #endregion

        #region methods

        public static myFilePath GetFilePath()
        {
            string folder = DateTime.Now.ToString("yyyy-MM");
            string filePath = ConfigurationManager.AppSettings["files"].ToString();
            filePath = HttpContext.Current.Request.PhysicalApplicationPath + filePath + "\\" + folder;
            return new myFilePath
            {
                folder = folder,
                filePath = filePath
            };
        }
        public class myFilePath
        {
            public string folder { get; set; }
            public string filePath { get; set; }
        }

        /// <summary>
        /// 本地路径转换成URL相对路径
        /// </summary>
        /// <param name="imagesurl1"></param>
        /// <returns></returns>
        public static string urlconvertor(string imagesurl1)
        {
            string tmpRootDir = HttpContext.Current.Server.MapPath(System.Web.HttpContext.Current.Request.ApplicationPath.ToString());//获取程序根目录
            string imagesurl2 = imagesurl1.Replace(tmpRootDir, ""); //转换成相对路径
            imagesurl2 = imagesurl2.Replace(@"\", @"/");
            return imagesurl2;
        }

        /// <summary>
        /// 相对路径转换成服务器本地物理路径
        /// </summary>
        /// <param name="imagesurl1"></param>
        /// <returns></returns>
        public static string urlconvertorlocal(string imagesurl1)
        {
            string tmpRootDir = HttpContext.Current.Server.MapPath(System.Web.HttpContext.Current.Request.ApplicationPath.ToString());//获取程序根目录
            string imagesurl2 = tmpRootDir + imagesurl1.Replace(@"/", @"\"); //转换成绝对路径
            return imagesurl2;
        }

        private string getimagefullpath(string recpath)
        {
            return HttpContext.Current.Request.PhysicalApplicationPath + recpath.Replace(@"/", @"\");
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

        public class wangImgUpload
        {
            // errno 即错误代码，0 表示没有错误。
            //       如果有错误，errno != 0，可通过下文中的监听函数 fail 拿到该错误码进行自定义处理
            public System.Int32 errno { get; set; }

            // data 是一个数组，返回若干图片的线上地址
            public List<string> data { get; set; }
            public wangImgUpload() { }
        }
        #endregion

    }

    /// <summary>
    /// 发票图片解析时使用
    /// </summary>
    public class invoiceUploadFile : uploadFile
    {
        public object invoiceResult { get; set; }
    }

    public class deletefilepath
    {
        public string path { get; set; }
    }
}