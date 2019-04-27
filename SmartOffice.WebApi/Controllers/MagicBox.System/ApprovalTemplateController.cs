using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Models;
using MagicBox.WebApi;
using Microsoft.Owin.Security.Cookies;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 审批阶段
    /// </summary>
    [Authorize]
    public class ApprovalTemplateController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/ApprovalTemplate/GetApprovalTemplates")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new ApprovalTemplateManager();
                return manager.GetRecords(request);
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
        [Route("api/ApprovalTemplate/Save")]
        public WebApiResponse Save(ApprovalTemplate Entity)
        {
            try
            {
                var manager = new ApprovalTemplateManager();
                if (Entity.BusinessType.Contains(","))
                {
                    return manager.Save(Entity, CurrentUserId, true);
                }
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取审核步骤
        /// </summary>
        /// <param name="requst"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/ApprovalTemplate/GetApprovalStage")]
        public object GetApprovalStage(approvalRequest requst)
        {
            try
            {
                var manager = new ApprovalStageManager();
                return manager.GetApprovalStage(requst.templateId, requst.businessType, requst.businessOrderNo);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        public class approvalRequest
        {
            public string templateId { get; set; }
            public string businessType { get; set; }
            public int businessOrderNo { get; set; }
        }
    }
}