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
    /// 假期剩余量
    /// </summary>
    public class RemainSalaryHolidayLogController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/RemainSalaryHolidayLog/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new RemainSalaryHolidayLogManager();
                var result = manager.APIController(request, CurrentUserId, "RemainSalaryHolidayLog", "UserId", "UserId");
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据(小程序)
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/RemainSalaryHolidayLog/GetRecordsWechat")]
        public WebApiResponse GetRecordsWechat(WebApiRequest request)
        {
            try
            {
                var manager = new RemainSalaryHolidayLogManager();
                var result = manager.APIControllerWechat(request, CurrentUserId, "RemainSalaryHolidayLog", "UserId", "UserId");
                return result;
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
        [Route("api/RemainSalaryHolidayLog/GetRecordsList")]
        public WebApiResponse GetRecordsList(WebApiRequest request)
        {
            try
            {
                var manager = new RemainSalaryHolidayLogManager();
                var result = manager.GetRecords(request);
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据ByUserId
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/RemainSalaryHolidayLog/GetRecordsByUserId")]
        public WebApiResponse GetRecordsByUserId(WebApiRequest request)
        {
            try
            {
                var manager = new RemainSalaryHolidayLogManager();
                var result = manager.GetRecordsForCurrentUser(request, CurrentUserId);
                return result;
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
        [Route("api/RemainSalaryHolidayLog/Save")]
        public WebApiResponse Save(IList<RemainSalaryHolidayLog> Entity)
        {
            try
            {
                var manager = new RemainSalaryHolidayLogManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 一键生成假期剩余记录
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/RemainSalaryHolidayLog/MakeEveryOneData")]
        public WebApiResponse MakeEveryOneData(MakeEveryOneDataEntity Entity)
        {
            try
            {
                var manager = new RemainSalaryHolidayLogManager();
                return manager.MakeEveryOneData(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 获取批量导入模板下载地址
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/RemainSalaryHolidayLog/GetImportTemplatePath")]
        public string GetImportTemplatePath()
        {
            try
            {
                return Request.RequestUri.Scheme + "://" + Request.RequestUri.Host + ":" + Request.RequestUri.Port + "/template/带薪假剩余量导入模板.xlsx";
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 备份每人每天排班
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [AcceptVerbs("GET", "POST")]
        [AllowAnonymous]
        [Route("api/RemainSalaryHolidayLog/RunServicesCycleCalculationEveryUserNJ")]
        public WebApiResponse RunServicesCycleCalculationEveryUserNJ()
        {
            try
            {
                var manager = new EveryUserDayScheduleLogManager();
                return manager.RunServicesCycleCalculationEveryUserNJ(null, 1);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}