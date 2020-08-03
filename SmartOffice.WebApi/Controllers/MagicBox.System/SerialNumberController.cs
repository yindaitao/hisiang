using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using MagicBox.Models;
using MagicBox.BusinessLogic;
using SmartOffice.Models.Models;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 序列号
    /// </summary>
    [Authorize]
    public class SerialNumberController : ApiControllerManager
    {


        [Route("api/SerialNumber/GetSerialNumberInfo")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new SerialNumberManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        [Route("api/SerialNumber/GetDocSerialNumber")]
        [HttpPost]
        //根据业务类型查询
        public WebApiResponse GetDocSerialNumber([FromBody]string BusinessType)
        {
            try
            {
                var manager = new SerialNumberManager();
                return manager.GetDocSerialNumber(BusinessType);
            }
            catch (Exception ex)
            {
                throw new MyHttpException("序列号获取数据错误：", ex);
            }
        }
    }
}