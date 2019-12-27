using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Models;
using MagicBox.WebApi;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers.MagicBox.System
{
    /// <summary>
    /// 消息记录
    /// </summary>
    public class MessageRecordsController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        [Zip]
        [HttpPost]
        [Route("api/MessageRecords/GetMessageRecords")]
        public WebApiResponse GetMessageRecords(WebApiRequest request)
        {
            try
            {
                var manager = new MessageRecordsManager();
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
        [Route("api/MessageRecords/Save")]
        public WebApiResponse Save(List<MessageRecords> Entities)
        {
            try
            {
                var manager = new MessageRecordsManager();
                return manager.Save(Entities, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 推送消息到指定的用户
        /// </summary>
        [Zip]
        [HttpPost]
        [Route("api/MessageRecords/SendMessage")]
        public WebApiResponse SendMessage(SendMessageEntity entity)
        {
            try
            {
                var manager = new MessageRecordsManager();
                MessageRecordsManager.SendMessage(entity.toUser, entity.subject, entity.content, entity.toMailAddress, entity.keyword1, entity.keyword2);
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = "successfully"
                };
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}
