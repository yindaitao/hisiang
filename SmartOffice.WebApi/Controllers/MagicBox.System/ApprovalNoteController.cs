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
    public class ApprovalNoteController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/ApprovalNote/GetApprovalNotes")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new ApprovalNoteManager();
                return manager.GetRecords(request, CurrentUserId.Value);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        ///[Zip]
        [HttpGet]
        [Route("api/ApprovalNote/GetApprovalNotesone")]
        public string GetRecordsT()
        {
            try
            {                
                var manager = new ApprovalNoteManager();
                System.Data.DataTable dt= manager.GetRecordsone(CurrentUserId.Value);
                
              string vv=  Newtonsoft.Json.JsonConvert.SerializeObject(dt);
                return vv;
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
        [Route("api/ApprovalNote/Save")]
        public WebApiResponse Save(ApprovalNote Entity)
        {
            try
            {
                var manager = new ApprovalNoteManager();

                //驻留内存
                MagicBox.BusinessLogic.PermanentMemory.Instance(manager);

                return manager.Save(Entity);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}