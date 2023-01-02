using MagicBox.Download;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;

namespace NewMediaOperationalPlatform.WebApi.Controllers.MagicBox.System
{
    /// <summary>
    /// 下载文件
    /// </summary>
    [Authorize]
    public class DownloadController : ApiController
    {
        [Zip]
        [HttpPost]
        [Route("api/Download/file")]
        public DownloadResult DownLoad([FromBody] string file)
        {
            try
            {
                string tmpRootDir = HttpContext.Current.Request.PhysicalApplicationPath;//获取程序根目录  
                string imagesurl2 = tmpRootDir + file.Replace(@"/", @"\"); //转换成绝对路径 
                var stream = new FileStream(imagesurl2, FileMode.Open);
                var result = new DownloadResult(stream);
                return result;
            }
            catch (Exception ex)
            {
                this.StatusCode(HttpStatusCode.BadRequest);
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 获取导入模板下载地址
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Download/GetImportTemplatePath")]
        public string GetImportTemplatePath([FromBody] string fileName)
        {
            try
            {
                return Request.RequestUri.Scheme + "://" + Request.RequestUri.Host + ":" + Request.RequestUri.Port + "/template/" + fileName + ".xlsx";
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}
