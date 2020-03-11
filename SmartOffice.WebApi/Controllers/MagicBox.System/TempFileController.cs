using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net;
using System.Text;
using System.Web;
using System.Web.Http;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 临时文件
    /// </summary>
    [Authorize]
    public class TempFileController : ApiControllerManager
    {
        /// <summary>
        /// 生成上传文件使用的临时数据
        /// </summary>
        /// <param name="code"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/TempFile/CreateTempFile")]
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
        [Route("api/TempFile/GetTempFile")]
        public WebApiResponse GetTempFile([FromBody]string code)
        {
            try
            {
                var manager = new TempFileManager();
                var result = manager.GetTempFile(code, CurrentUserId);
                if (result != null)
                {
                    List<InvoiceParserSerivces.InvoiceList> invoiceResult = null;
                    #region image parser
                    if (ConfigurationManager.AppSettings["isInvoiceImageParser"] != null && Convert.ToBoolean(ConfigurationManager.AppSettings["isInvoiceImageParser"]))
                    {
                        var extension = result.rawFileName.Split('.').LastOrDefault();
                        var base64String = string.Empty;
                        if (extension.Contains("pdf"))
                        {
                            var image = MagicBox.InvoiceParserSerivces.ConvertEx.PDFToImage(result.filePath);
                            base64String = MagicBox.InvoiceParserSerivces.ConvertEx.ImageToBase64(image);
                        }
                        if (extension.Contains("png") || extension.Contains("jpg") || extension.Contains("jpeg") || extension.Contains("bmp"))
                        {
                            base64String = MagicBox.InvoiceParserSerivces.ConvertEx.ImageToBase64(result.filePath);
                        }
                        invoiceResult = MagicBox.InvoiceParserSerivces.AliInvoiceService.ImageParser(base64String);
                    }
                    #endregion
                    return new WebApiResponse
                    {
                        RecordCount = 1,
                        data = new invoiceUploadFile
                        {
                            filePath = result.filePath,
                            rawFileName = result.rawFileName,
                            invoiceResult = invoiceResult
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

    }

}