using MagicBox.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Web.Http;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using SmartOffice.BusinessLogic;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 权限
    /// </summary>
    [Authorize]
    public class AuthorizationController : ApiControllerManager
    {
        /// <summary>
        /// 获取权限记录
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Authorization/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new AuthorizationManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        /// <summary>
        /// 获取树形组织结构
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Authorization/GetOrganizations")]
        public IList<OrganizationUser> GetOrganizations(WebApiRequest request)
        {
            try
            {
                var manager = new AuthorizationManager();
                return manager.GetTreeOrganizationUser(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Authorization/GetTreeUserAuthorization")]
        public IList<AuthorizationManager.UserAuthorization> GetTreeUserAuthorization([FromBody] int? UserId)
        {
            try
            {
                var manager = new AuthorizationManager();
                return manager.GetTreeUserAuthorization(BranchId, UserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Authorization/GetUserAuthorization_Mobile")]
        public IList<AuthorizationManager.UserAuthorization> GetUserAuthorization_Mobile()
        {
            try
            {
                var manager = new AuthorizationManager();
                return manager.GetUserAuthorization_Mobile(CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Authorization/GetMyAuthorization_Mobile")]
        public WebApiResponse GetMyAuthorization_Mobile()
        {
            try
            {
                var manager = new AuthorizationManager();
                return manager.GetMyAuthorization_Mobile(CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Authorization/Save")]
        public WebApiResponse BusinessObjectSave(AuthorizationManager.auth request)
        {
            try
            {
                var manager = new AuthorizationManager();
                return manager.Save(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}
