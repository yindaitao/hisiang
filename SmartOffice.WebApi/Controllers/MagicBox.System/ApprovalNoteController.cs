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
using System.Threading.Tasks;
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
        /// 获取审核步骤
        /// </summary>
        /// <param name="requst"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/ApprovalNote/GetApproveStageFlow")]
        public object GetApprovalStage([FromBody]int approveNoteEntry)
        {
            try
            {
                var manager = new ApprovalNoteManager();
                return manager.GetApproveStageFlow(approveNoteEntry);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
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

        /// <summary>
        /// 只选择记录条数
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/ApprovalNote/GetRecordCounter")]
        public WebApiResponse GetRecordCounter(WebApiRequest request)
        {
            try
            {
                var manager = new ApprovalNoteManager();
                return manager.GetRecordCounter(request, CurrentUserId);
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
        public WebApiResponse ApproveProcessHandle(ApprovalNote Entity)
        {
            try
            {
                var manager = new ApprovalNoteManager();

                //驻留内存
                PermanentMemory.Instance(manager);

                return manager.ApproveProcessHandle(Entity);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        #region 外部系统使用
        /// <summary>
        /// 添加审批记录
        /// 外部系统审批使用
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
                return manager.CreateApproveFlow(entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        #region 外部系统使用    合同模块使用（可把审批人传回FRP）
        /// <summary>
        /// 添加审批记录
        /// 外部系统审批使用
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/ApprovalNote/AddApproveFlowContract")]
        public WebApiResponse NewApproveNoteContract(FlowEntity entity)
        {
            try
            {
                var manager = new ApprovalNoteManager();
                return manager.CreateApproveFlowContract(entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 上传发票(鼓山)
        /// 使用Form-data上传对象，key值比较是flowEntry
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/ApprovalNote/AddApproveFlowForAttentment")]
        public async Task<WebApiResponse> NewApproveNote()
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion

            //文件存放的地址
            var myfp = UploadController.GetFilePath();
            var provider = new MyStreamProvider(myfp.filePath);
            try
            {
                // Read the form data and return an async task.
                await Request.Content.ReadAsMultipartAsync(provider);

                FlowEntity flowEntity = null;
                var flowEntityJSONString = string.Empty;

                // Show all the key-value pairs.
                // 显示所有“键-值”对
                foreach (var key in provider.FormData.AllKeys)
                {
                    if (key == "flowEntity")
                    {
                        flowEntityJSONString = provider.FormData.GetValues(key).FirstOrDefault();
                    }
                }
                if (string.IsNullOrEmpty(flowEntityJSONString) == false)
                {
                    flowEntity = Newtonsoft.Json.JsonConvert.DeserializeObject<FlowEntity>(flowEntityJSONString);
                }

                var file = new MyMultipartFileData(provider.FileData[0].Headers, provider.FileData[0].LocalFileName);

                string fileName = UploadController.urlconvertor(file.LocalFileName);

                flowEntity.AttachmentName = file.OldFileName;
                flowEntity.AttachmentPath = fileName;
                var manager = new ApprovalNoteManager();
                return manager.CreateApproveFlow(flowEntity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 上传发票（FRP）
        /// 使用Form-data上传对象，key值比较是flowEntry
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/ApprovalNote/AddApproveFlowForAttentmentContract")]
        public async Task<WebApiResponse> NewApproveNoteAttentment()
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion

            //文件存放的地址
            var myfp = UploadController.GetFilePath();
            var provider = new MyStreamProvider(myfp.filePath);
            try
            {
                // Read the form data and return an async task.
                await Request.Content.ReadAsMultipartAsync(provider);

                FlowEntity flowEntity = null;
                var flowEntityJSONString = string.Empty;

                // Show all the key-value pairs.
                // 显示所有“键-值”对
                foreach (var key in provider.FormData.AllKeys)
                {
                    if (key == "flowEntity")
                    {
                        flowEntityJSONString = provider.FormData.GetValues(key).FirstOrDefault();
                    }
                }
                if (string.IsNullOrEmpty(flowEntityJSONString) == false)
                {
                    Log.Logger.Writer("【api/ApprovalNote/AddApproveFlowForAttentmentContract】Content："+flowEntityJSONString);
                    flowEntity = Newtonsoft.Json.JsonConvert.DeserializeObject<FlowEntity>(flowEntityJSONString);
                }

                var file = new MyMultipartFileData(provider.FileData[0].Headers, provider.FileData[0].LocalFileName);

                string fileName = UploadController.urlconvertor(file.LocalFileName);

                flowEntity.AttachmentName = file.OldFileName;
                flowEntity.AttachmentPath = fileName;
                var manager = new ApprovalNoteManager();
                return manager.CreateApproveFlowContract(flowEntity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/ApprovalNote/AddApproveFlowForAttentmentContractTest")]
        public WebApiResponse NewApproveNoteAttentmentTest(FlowEntity flowEntity)
        {

            var manager = new ApprovalNoteManager();
            return manager.CreateApproveFlowContract(flowEntity, CurrentUserId);
        }

        #endregion

        /// <summary>
        /// 外部系统根据审批记录单直接在外部系统里审批
        /// </summary>
        /// <param name="ApproveContent"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/ApprovalNote/Approve")]
        public WebApiResponse Approve(ApproveContent appContent)
        {
            try
            {
                var manager = new ApprovalNoteManager();
                //驻留内存
                PermanentMemory.Instance(manager);

                return manager.ApproveForExternal(appContent);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 外部单据发起作废审批流
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/ApprovalNote/CancelApproveFlow")]
        public WebApiResponse CancelApproveFlow([FromBody] string businessOrderNo)
        {
            try
            {

                var manager = new ApprovalNoteManager();

                return manager.CancelApproveFlow(businessOrderNo);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        #endregion

        #region test

        /// <summary>
        /// 测试使用
        /// </summary>
        /// <returns></returns>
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

        /// <summary>
        /// 测试使用
        /// </summary>
        /// <returns></returns>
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

        [HttpPost]
        [Route("api/ApprovalNote/testWechat")]
        public WebApiResponse testWechat([FromBody] int docentry)
        {
            try
            {
                var manager = new ApprovalNoteManager();
                manager.testWeChat(docentry);
                return new WebApiResponse
                {
                    RecordCount = 1,

                };
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        #endregion
    }
}