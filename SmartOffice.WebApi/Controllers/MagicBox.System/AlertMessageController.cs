using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Models;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers.MagicBox.System
{
    /// <summary>
    /// 警报消息
    /// </summary>
    public class AlertMessageController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        [Zip]
        [HttpPost]
        [Route("api/AlertMessage/GetAlertMessage")]
        public WebApiResponse GetAlertMessage(WebApiRequest request)
        {
            try
            {
                var manager = new AlertMessageManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        [Zip]
        [HttpPost]
        [Route("api/AlertMessage/Save")]
        public WebApiResponse Save(List<AlertMessage> Entities)
        {
            try
            {
                var manager = new AlertMessageManager();
                return manager.Save(Entities, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}