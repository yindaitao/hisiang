using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using MagicBox.WebApi;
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

namespace MagicBox.Controllers
{
    /// <summary>
    /// 发票
    /// </summary>
    [Authorize]
    public class InvoiceController : ApiControllerManager
    {

        /// <summary>
        /// 上传发票
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Invoice/invoice")]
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
            var myfp = UploadController.GetFilePath();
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
                    var varPath = UploadController.urlconvertor(fileInfo.FullName);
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

        /// <summary>
        /// 发票
        /// 匿名上传文件
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [AllowAnonymous]
        [Route("api/Invoice/File")]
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
                var myfp = UploadController.GetFilePath();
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
                        var varPath = UploadController.urlconvertor(fileInfo.FullName);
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
        /// 生成上传文件使用的临时数据
        /// </summary>
        /// <param name="code"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Invoice/CreateTempFile")]
        public WebApiResponse CreateTempFile([FromBody]string code)
        {
            try
            {
                var manager = new TempFileManager();
                return manager.CreateTempFile(code, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取上传文件的路径
        /// </summary>
        /// <param name="code"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Invoice/GetTempFile")]
        public WebApiResponse GetTempFile([FromBody]string code)
        {
            try
            {
                var manager = new TempFileManager();
                var result = manager.GetTempFile(code, CurrentUserId);
                if (result != null)
                {
                    var filePath = UploadController.urlconvertorlocal(result.filePath);
                    var invoiceResultString = ImageParser(filePath, result.rawFileName.Split('.').LastOrDefault());
                    return new WebApiResponse
                    {
                        RecordCount = 1,
                        data = new invoiceUploadFile
                        {
                            filePath = result.filePath,
                            rawFileName = result.rawFileName,
                            invoiceResult = invoiceResultString
                        }
                    };
                }
                else
                {
                    return new WebApiResponse
                    {
                        RecordCount = 0,
                        data = null
                    };
                }
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        public static string ImageParser(string filePath, string extension)
        {
            var invoiceResultString = string.Empty;
            if (ConfigurationManager.AppSettings["isInvoiceImageParser"] != null && Convert.ToBoolean(ConfigurationManager.AppSettings["isInvoiceImageParser"]))
            {
                Logger.Writer(filePath);
                var base64String = string.Empty;
                if (extension.Contains("pdf") || extension.Contains("PDF"))
                {
                    var image = MagicBox.InvoiceParserSerivces.ConvertEx.PDFToImage(filePath);
                    if (image != null)
                    {
                        base64String = MagicBox.InvoiceParserSerivces.ConvertEx.getFileBase64(image);
                    }
                }
                if (extension.Contains("png") || extension.Contains("jpg") || extension.Contains("jpeg") || extension.Contains("bmp"))
                {
                    base64String = MagicBox.InvoiceParserSerivces.ConvertEx.getFileBase64(filePath);
                }
                if (!String.IsNullOrEmpty(base64String))
                {
                    invoiceResultString = MagicBox.InvoiceParserSerivces.InvoiceParser.ImageForBase64String(base64String);
                }
            }
            return invoiceResultString;
        }

    }

}