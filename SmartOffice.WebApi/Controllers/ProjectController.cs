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
    /// 项目管理
    /// </summary>
    [Authorize]
    public class ProjectController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Project/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new ProjectManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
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
        [Route("api/Project/Save")]
        public WebApiResponse Save(IList<Project> EntityList)
        {
            try
            {
                var manager = new ProjectManager();
                return manager.Save(EntityList, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}