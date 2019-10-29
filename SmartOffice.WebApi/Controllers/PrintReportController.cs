using MagicBox.Common.WebApi;
using MagicBox.Models;
using MagicBox.WebApi;
using SmartOffice.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers
{
    public class PrintReportController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/PrintReport/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new PrintReportManager();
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
        [Route("api/PrintReport/Save")]
        public WebApiResponse Save(PrintReport Entity)
        {
            try
            {
                var manager = new PrintReportManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        
    }
}