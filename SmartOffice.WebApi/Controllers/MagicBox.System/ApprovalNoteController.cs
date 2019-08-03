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
                return manager.GetRecords(request, CurrentUserId);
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
                System.Data.DataTable dt = manager.GetRecordsone(CurrentUserId);

                string vv = Newtonsoft.Json.JsonConvert.SerializeObject(dt);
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

        /// <summary>
        /// 添加审批记录
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/ApprovalNote/AddApproveFlow")]
        public WebApiResponse NewApproveNote(ApprovalNote Entity)
        {
            try
            {
                var manager = new ApprovalNoteManager();
                return manager.NewApproveNote(Entity);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        [HttpGet]
        [Route("api/ApprovalNote/ApporveFlow")]
        public WebApiResponse testApporveFlow()
        {
            try
            {
                var entity = new ApprovalNote();
                entity.CreatorId = 28;
                entity.Creator = "vincent";
                entity.CreateDate = DateTime.Now;
                entity.Originator = 13;
                entity.OriginatorName = "vincent";

                entity.Template = "FRP-Payment";//审批模板
                entity.ref1 = 90000.ToString();
                entity.ApproveType = MagicBoxEnumerator.emApproveType.External;
                entity.ApprovalStage = "001";//审批阶段
                entity.ApproveStatus = MagicBox.MagicBoxEnumerator.emApproveStatus.Pending;

                NewApproveNote(entity);
                return new WebApiResponse();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}