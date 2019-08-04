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
        public WebApiResponse NewApproveNote(FlowEntity entity)
        {
            try
            {
                var manager = new ApprovalNoteManager();
                return manager.NewApproveNote(entity);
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
                var entity = new FlowEntity();
                entity.Creator = 13;//发起人

                entity.BusinessType = "FRP-Payment";//业务单据类型 - 付款申请
                entity.BusinessOrderNo = "12872";
                entity.ref1 = 90000.ToString();//付款金额
                entity.RequestContent = "付 马士基 海运费";//审批备注
                entity.ContentType = MagicBoxEnumerator.emContentType.Text;

                return NewApproveNote(entity);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        [HttpGet]
        [Route("api/ApprovalNote/ApporveFlow2")]
        public WebApiResponse testApporveFlow2()
        {
            try
            {
                var entity = new FlowEntity();
                entity.Creator = 13;//发起人

                entity.BusinessType = "FRP-Payment";//业务单据类型 - 付款申请
                entity.BusinessOrderNo = "12873";
                entity.ref1 = 110000.ToString();//付款金额
                entity.RequestContent = "付 马士基 运费";//审批备注
                entity.ContentType = MagicBoxEnumerator.emContentType.Text;

                return NewApproveNote(entity);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}