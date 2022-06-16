using MagicBox.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using MagicBox.Models;
using MagicBox.Log;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 用户相关
    /// </summary>
    [Authorize]
    public class UserController : ApiControllerManager
    {
        /// <summary>
        /// 获取条数
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/User/GetUsers")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new UserManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取条数
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/User/GetUserListForOrganization")]
        public WebApiResponse GetUserListForOrganization([FromBody]string organizationCode)
        {
            try
            {
                var manager = new UserManager();
                return manager.GetUserListForOrganization(organizationCode);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 保存数据
        /// </summary>
        /// <param name="user"></param>
        /// <returns></returns>

        [Route("api/User/Save")]
        [HttpPost]
        public WebApiResponse Save(User user)
        {
            try
            {
                UserManager manager = new UserManager();
                return manager.Save(user, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取用户的OpenId
        /// </summary>
        /// <param name="UserId"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/User/GetOpenId")]
        public string GetUserOpenId([FromBody]int UserId)
        {
            try
            {
                return UserManager.GetUser(UserId).WechatOpenID;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 验证之前账户有没有绑定小程序ID
        /// </summary>
        /// <param name="menuId"></param>
        [AcceptVerbs("GET", "POST")]
        [AllowAnonymous]
        [Route("api/User/ValidateUserInfo")]
        public WebApiResponse ValidateUserInfo(ValidateUserInfoEntity entity)
        {
            if (entity != null) {
                Logger.Writer($"{entity}");
                var json = Newtonsoft.Json.JsonConvert.SerializeObject(entity);
                Logger.Writer($"输出传过来的值");
                Logger.Writer($"{json}");
            }
            return UserManager.ValidateUserInfo(entity.UserId, entity.Pswd, entity.OpenId);
        }
    }
    public class ValidateUserInfoEntity
    {
        public string UserId { get; set; }
        public string Pswd { get; set; }
        public string OpenId { get; set; }
    }
}