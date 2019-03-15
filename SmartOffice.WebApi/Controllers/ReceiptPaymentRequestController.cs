using NewMediaOperationalPlatform.BusinessLogic;
using NewMediaOperationalPlatform.Models.UI;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using System.Configuration;

namespace NewMediaOperationalPlatform.Controllers
{
    /// <summary>
    /// 应收核销申请
    /// </summary>
    [Authorize]
    public class ReceiptPaymentRequestController : ApiControllerManager
    {

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpGet]
        [Route("api/ReceiptPaymentRequest/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new ReceiptPaymentRequestManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取未清的销售订单
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/ReceiptPaymentRequest/GetOpenSalesOrder")]
        public WebApiResponse GetOpenSalesOrder(WebApiRequest request)
        {
            try
            {
                var manager = new ReceiptPaymentRequestManager();
                return manager.GetOpenSalesOrder(request,CurrentUserId.Value);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取未清的合同
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/ReceiptPaymentRequest/GetOpenContract")]
        public WebApiResponse GetOpenContract(WebApiRequest request)
        {
            try
            {
                var manager = new ReceiptPaymentRequestManager();
                return manager.GetOpenContract(request);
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
        [Zip]
        [HttpPost]
        [Route("api/ReceiptPaymentRequest/GetReceiptPaymentRequests")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new ReceiptPaymentRequestManager();
                return manager.GetRecords(request, CurrentUserId.Value);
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
        [Zip]
        [HttpPost]
        [Route("api/ReceiptPaymentRequest/GetReceiptPaymentRequestDetail")]
        public WebApiResponse GetDetail(WebApiRequest request)
        {
            try
            {
                var manager = new ReceiptPaymentRequestManager();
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
        [Route("api/ReceiptPaymentRequest/Save")]
        public WebApiResponse Save(UIReceiptPaymentRequest uiEntity)
        {
            try
            {
                var manager = new ReceiptPaymentRequestManager();
                return manager.Save(uiEntity, CurrentUserId.Value);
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
        [Route("api/ReceiptPaymentRequest/Delete")]
        public WebApiResponse Delete(UIReceiptPaymentRequest uiEntity)
        {
            try
            {
                var manager = new ReceiptPaymentRequestManager();
                return manager.Delete(uiEntity, CurrentUserId.Value);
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
        [Zip]
        [HttpPost]
        [Route("api/ReceiptPaymentRequest/GetSalesOrders")]
        public WebApiResponse GetSalesOrders(WebApiRequest request)
        {
            try
            {
                var manager = new SalesOrderManager();                
                //var aa=manager.GetRecords(request);
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        #region 上传下载获取路径
        /// <summary>
        /// 查询附件存储的虚拟目录
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpGet]
        [Route("api/ReceiptPaymentRequest/PaymentAttachmentPath")]
        public string GetPaymentAttachment()
        {
            try
            {
                return ConfigurationManager.AppSettings["VirtualDirectory"];
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取附件存储的物里路径
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpGet]
        [Route("api/ReceiptPaymentRequest/physicalPath")]
        public string GetphysicalPath()
        {
            try
            {
                return ConfigurationManager.AppSettings["files"];
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        } 
        #endregion
    }
}