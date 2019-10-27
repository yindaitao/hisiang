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

namespace SmartOffice.WebApi.Controllers
{
    /// <summary>
    /// 跨域接口请求
    /// </summary>
    [Authorize]
    public class CommonController : ApiControllerManager
    {
        
    }
    class ResultEntity
    {
        public string Code { get; set; }
        public string Name { get; set; }
    }
}