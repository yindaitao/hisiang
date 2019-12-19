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
                return manager.GetTempFile(code, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }

}