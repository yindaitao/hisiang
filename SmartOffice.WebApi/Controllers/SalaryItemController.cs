using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers
{
    /// <summary>
    /// 工资项目
    /// </summary>
    [Authorize]
    public class SalaryItemController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/SalaryItem/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryItemManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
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
        [HttpPost]
        [Route("api/SalaryItem/GetRecordsNoCompanyId")]
        public WebApiResponse GetRecordsNoCompanyId(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryItemManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 给工资项目排序
        /// </summary>
        /// <param name="SolutionId"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/SalaryItem/VisOrderSalaryItem")]
        public WebApiResponse VisOrderSalaryItem(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryItemManager();
                return manager.VisOrderSalaryItem(request, CurrentUserId);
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
        [Route("api/SalaryItem/Save")]
        [HttpPost]
        public WebApiResponse Save(SalaryItem Entity)
        {
            try
            {
                var manager = new SalaryItemManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        /// <summary>
        /// 保存集合
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [Route("api/SalaryItem/SaveList")]
        [HttpPost]
        public WebApiResponse SaveList(List<SalaryItem> param)
        {
            try
            {
                var manager = new SalaryItemManager();
                return manager.SaveList(param, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/SalaryItem/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new SalaryItemManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
    public class SalaryItemListAndSolutionId
    {
        public List<SalaryItem> EntityList { get; set; }
        public string SolutionId { get; set; }
    }
}