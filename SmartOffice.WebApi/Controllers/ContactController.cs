using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 联系人
    /// </summary>
    [Authorize]
    public class ContactController : ApiControllerManager
    {

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Contact/GetNewCode")]
        public string GetNewResourceId()
        {
            try
            {
                var manager = new ContactManager();
                return manager.GetNewCode();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
                throw;
            }
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Contact/GetRecords")]
        public WebApiResponse GetContactList(WebApiRequest request)
        {
            try
            {
                var manager = new ContactManager();
                return manager.GetRecordsForCurrentUser(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Contact/Save")]
        public WebApiResponse Save(Contact Entity)
        {
            try
            {
                var manager = new ContactManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 验证是否有请求数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Route("api/Contact/ContactEventRequest")]
        [HttpPost]
        public WebApiResponse ContactEventRequest(ContactRqParam Entity)
        {
            try
            {
                var manager = new ContactManager();
                return manager.ContactEventRequest(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}