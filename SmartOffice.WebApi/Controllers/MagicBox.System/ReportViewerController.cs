using MagicBox.Download;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Web.Http;
using MagicBox.WebApi;
using MagicBox.Common.WebApi;
using MagicBox.BusinessLogic;
using MagicBox.Models;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 报表展示
    /// </summary>
    [Authorize]
    public class ReportViewerController : ApiControllerManager
    {
        public class ReportObject
        {
            public string MenuId { get; set; }
            public Report Report { get; set; }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/ReportViewer/GetReports")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new ReportViewerManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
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
        [Zip]
        [HttpPost]
        [Route("api/ReportView/GetMenuTree")]
        public IList<MenuManager.TreeMenu> GetCollectionMenus()
        {
            try
            {
                var manager = new ReportViewerManager();
                return manager.GetTreeMenu();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="reportObject"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/ReportViewer/Save")]
        public WebApiResponse Save(ReportObject reportObject)
        {
            try
            {
                var manager = new ReportViewerManager();
                return manager.Save(reportObject.MenuId, reportObject.Report, CurrentUserId, Organization);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取报表参数
        /// </summary>
        /// <param name="ReportId"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/ReportViewer/GetReportParameters")]
        public WebApiResponse GetReportParameters([FromBody]int ReportId)
        {
            try
            {
                var manager = new ReportViewerManager();
                return manager.GetReportParameters(ReportId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 报表查询参数对象
        /// </summary>
        public class ParameterSelectObject
        {
            public object ParameterRequest;
            public bool isSingle;
        }

        /// <summary>
        /// 根据报表参数 展示可选择表
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/ReportViewer/GetReportParameterSelectTable")]
        public ReportResult GetReportParameterSelectTable(WebApiRequest request)
        {
            var obj = Newtonsoft.Json.JsonConvert.DeserializeObject<ParameterSelectObject>(request.Parameter.ToString());
            var war = new WebApiRequest
            {
                pageIndex = request.pageIndex,
                rowsPerPage = request.rowsPerPage,
                type = request.type,
                Parameter = obj.ParameterRequest
            };
            var manager = new ReportViewerManager();
            return manager.GetReportParameterSelectTable(war, CurrentUserId, BranchId, Organization, obj.isSingle);
        }

        /// <summary>
        /// 执行报表
        /// </summary>
        /// <param name="ReportId"></param>
        /// <param name="pars"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/ReportViewer/ReportRunning")]
        public ReportResult ReportRunning(WebApiRequest request)
        {
            try
            {
                var manager = new ReportViewerManager();
                var result = manager.ReportRunning(request, CurrentUserId, Organization);
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 报表下载
        /// </summary>
        /// <param name="ReportId"></param>
        /// <param name="pars"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/ReportViewer/DownLoad")]
        public DownloadResult DownLoad(WebApiRequest request)
        {
            try
            {
                var manager = new ReportViewerManager();
                var stream = manager.DownLoad(request, CurrentUserId);
                var result = new DownloadResult(stream);
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取打印服务的地址
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpGet]
        [Route("api/ReportViewer/GetPrintServicesURL")]
        public string GetPrintServicesURL()
        {
            try
            {
                return System.Configuration.ConfigurationManager.AppSettings["PrintServicesUrl"];
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}
