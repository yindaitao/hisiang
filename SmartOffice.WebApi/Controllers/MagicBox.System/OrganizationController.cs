using MagicBox.BusinessLogic;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using MagicBox.Models;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 组织结构
    /// </summary>
    [Authorize]
    public class OrganizationController : ApiControllerManager
    {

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
                return manager.GetRecordsForCompany(request, CurrentUserId);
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
                return OrganizationManager.GetTreeOrganization(CurrentUserId, request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取树形组织结构(新)
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Organization/GetOrganizationTreeList")]
        public IList<OrganizationTreeList> GetOrganizationTreeList(GetOrgTreeRequest request)
        {
            try
            {
                return OrganizationManager.GetOrganizationTree(CurrentUserId, request.ParentId, request.IsWithUser);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取树形组织结构(存储过程)
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Organization/GetOrganizationTreeView")]
        public List<OrganizationManager.TreeModule> GetOrganizationTreeView()
        {
            try
            {
                return OrganizationManager.GetOrganizationTreeView(CurrentUserId);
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
        public IList<OrganizationUser> GetOrganizationTreeByParentId([FromBody]string organizationCode)
        {
            try
            {
                return OrganizationManager.GetParent(CurrentUserId, organizationCode);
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



    }
    public class GetOrgTreeRequest
    {
        public string ParentId { get; set; }
        public string IsWithUser { get; set; }
    }
}