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
using System.Configuration;
using System.IO;
using static MagicBox.Common.WebApi.WebApiMethod;
using Newtonsoft.Json;
using SmartOffice.Models;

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
        [Route("api/User/GetUsers")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new UserManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取用户对应的分支
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/User/GetUserBranch")]
        public WebApiResponse GetUserBranch([FromBody]int userId)
        {
            try
            {
                var manager = new UserManager();
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = manager.GetUserBranch(userId)
                };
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
                return manager.BusinessObjectSave(user, CurrentUserId.Value);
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
        ///[Zip]
        [Route("api/User/DeleteArray")]
        [HttpPost]
        public WebApiResponse DeleteArray(object userCodes)
        {
            try
            {
                var RequestParam = JsonConvert.DeserializeObject<DeleteArray>("{" + userCodes.ToString().Replace("{", "").Replace("}", "").ToString() + "}");
                /***************************/
                UserManager manager = new UserManager();
                return manager.DeleteUserArray(RequestParam.strArr.ToString(), CurrentUserId.Value);
                //return manager.BusinessObjectSave(user, CurrentUserId.Value);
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
        [Route("api/User/WeChatSave")]
        [HttpPost]
        public WebApiResponse Save(object para)
        {
            try
            {
                WeChatLoginModel model = JsonConvert.DeserializeObject<WeChatLoginModel>(para.ToString());
                User user = JsonConvert.DeserializeObject<User>(model.request.Parameter.ToString());
                //UIUser user = JsonConvert.DeserializeObject<UIUser>(request.Parameter);
                //UIUser user = new UIUser();
                //微信重定向后的code值
                var code = model.code;
                //权限code值获取token
                var appId = ConfigurationManager.AppSettings["appId"];
                var appSecret = ConfigurationManager.AppSettings["appSecret"];
                var url = string.Format("https://api.weixin.qq.com/sns/jscode2session?appid={0}&secret={1}&js_code={2}&grant_type=authorization_code", appId, appSecret, code);
                var json = GetMethod(url);
                var obj = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);
                var openid = obj["openid"];
                //添加查询条件中的值openid
                //request.Parameter = request.Parameter.ToString().Replace("\"WechatOpenID\": \"\"", "\"WechatOpenID\": \"" + openid + "\"").Replace("\r\n", "");
                user.WechatOpenID = openid;

                UserManager manager = new UserManager();
                return manager.BusinessObjectSave(user, CurrentUserId.Value);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        [AllowAnonymous]
        /// <summary>
        /// 根据OpenID获取用户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/User/GetUserByWeChat")]
        public WebApiResponse GetUserByWeChat(object para)
        {
            try
            {
                WeChatLoginModel model = JsonConvert.DeserializeObject<WeChatLoginModel>(para.ToString());
                WebApiRequest request = model.request;
                //微信重定向后的code值
                var code = model.code;
                //权限code值获取token
                var appId = ConfigurationManager.AppSettings["appId"];
                var appSecret = ConfigurationManager.AppSettings["appSecret"];
                var url = string.Format("https://api.weixin.qq.com/sns/jscode2session?appid={0}&secret={1}&js_code={2}&grant_type=authorization_code", appId, appSecret, code);
                var json = GetMethod(url);
                var obj = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);
                var openid = obj["openid"];
                //添加查询条件中的值openid
                request.Parameter = request.Parameter.ToString().Replace("\"ConditionValue\": \"\"", "\"ConditionValue\": \"" + openid + "\"").Replace("\r\n", "");
                //if (json != null)
                //{
                //    //返回的JSON字段值返序列成对象
                //    var token = JsonConvert.DeserializeObject<OpenIdToken>(json);
                //    //获取OpenId
                //    OpenId = token.openid;
                //}
                //else
                //{
                //    WeChatSDK.RedirectErrorHtml("无法获取应该信息");
                //    return;
                //}

                var manager = new UserManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="uri"></param>
        /// <returns></returns>
        private string GetMethod(string uri, string ContentType = "application/json", bool isCookie = false)
        {
            var json = string.Empty;
            var request = GetRequest(uri);
            request.ContentType = ContentType;//"application/x-www-form-urlencoded; charset=UTF-8";
            if (isCookie) request.Headers.Add("Cookie", Config.Cookie);
            var response = request.GetResponse();
            using (var stream = response.GetResponseStream())
            {
                var sr = new StreamReader(stream);
                json = sr.ReadToEnd();
            }
            return json;
        }

        /// <summary>
        /// 保存当前用户的微信ID
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/User/BindWeChatID")]
        public WebApiResponse SaveWeChatID(string WeChatID)
        {
            try
            {

                var manager = new UserManager();
                manager.WeChatBinding((int)CurrentUserId, WeChatID);
                return new WebApiResponse
                {
                    data = 1,
                    RecordCount = 1
                };
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
    public class WeChatLoginModel
    {
        public string code;
        public string Code { get; set; }
        public WebApiRequest Request { get; set; }

        public WebApiRequest request;
    }
    public class WeChatSaveModel
    {
        public string code;
        public string Code { get; set; }
        public RequestModel Request { get; set; }

        public RequestModel request;
    }
    public class RequestModel
    {
        private string type;

        public string Type { get; set; }
        public string Parameter { get; set; }

        private string parameter;
    }
    public class DeleteArray
    {
        public string strArr { get; set; }
    }
}