using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using MagicBox.WebApi;
using MagicBox.BusinessLogic;

namespace MagicBox.Controllers
{
    /// <summary>
    /// WebSocket
    /// </summary>
    [NoLog]
    [Authorize]
    public class WebSocketController : ApiControllerManager
    {

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpGet]
        [Route("api/WebSocket/GetOnlineUser")]
        public object GetOnlineUser()
        {
            try
            {
                return MessageRecordsManager.GetOnlineUser(CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        [Zip]
        [HttpGet]
        [Route("api/WebSocket/GetUnreadMessageCounter")]
        public int GetUnreadMessage()
        {
            try
            {
                return MessageRecordsManager.GetUnreadMessageCounter(CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}
