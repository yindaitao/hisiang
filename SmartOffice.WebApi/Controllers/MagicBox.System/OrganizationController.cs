using MagicBox.BusinessLogic;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Models;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 组织结构
    /// </summary>
    [Authorize]
    public class OrganizationController : ApiControllerManager
    {

        [HttpPost]
        [Route("api/Organization/GetBranchCompanyEntity")]
        public WebApiResponse GetBranchCompanyEntity(WebApiRequest request)
        {
            try
            {
                var manager = new OrganizationManager();
                return manager.GetBranchCompanyEntity(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        /// <summary>
        /// 获取组织机构代码
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Organization/GetOrganizations")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new OrganizationManager();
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
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Organization/GetOrganizationTree")]
        public IList<OrganizationUser> GetOrganizationTree(WebApiRequest request)
        {
            try
            {
                return OrganizationManager.GetTreeOrganization(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取树形组织结构By  ParentId
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Organization/GetOrganizationTreeByParentId")]
        public IList<Organization> GetOrganizationTreeByParentId(WebApiRequest request)
        {
            try
            {
                return new OrganizationManager().GetTreeOrganizationByParentId(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取树形组织结构App
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Organization/GetOrganizationTreeApp")]
        public IList<OrganizationUser> GetOrganizationTreeApp()
        {
            try
            {
                return OrganizationManager.GetTreeOrganizationApp();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="uiEntity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Organization/Save")]
        public WebApiResponse Save(Organization Entity)
        {
            try
            {
                var manager = new OrganizationManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="uiEntity"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Organization/Delete")]
        public WebApiResponse Delete([FromBody] string Code)
        {
            try
            {
                var manager = new OrganizationManager();
                return manager.Delete(Code, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}