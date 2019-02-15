using MagicBox.Download;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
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
        public DownloadResult DownLoad([FromBody]string file)
        {
            try
            {
                var stream = new FileStream(file, FileMode.Open);
                var result = new DownloadResult(stream);
                return result;
            }
            catch (Exception ex)
            {
                this.StatusCode(HttpStatusCode.BadRequest);
                throw new MyHttpException(ex);
            }
        }
    }
}
