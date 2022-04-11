using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 财务凭证
    /// </summary>
    [Authorize]
    public class FI_JournalEntryController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/FI_JournalEntry/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new FI_JournalEntryManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        /// <summary>
        /// 生成凭证
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/FI_JournalEntry/CreateJournalEntry")]
        public WebApiResponse CreateJournalEntry(CreateJEParaModel para)
        {
            try
            {
                var manager = new FI_JournalEntryManager();
                return manager.CreateJournalEntry(para);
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
        [Route("api/FI_JournalEntry/Save")]
        public WebApiResponse Save(FI_JournalEntry Entity)
        {
            try
            {
                var manager = new FI_JournalEntryManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 手动同步用友 某些意外情况导致推送失败
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/FI_JournalEntry/CreateJE_Shoudong")]
        public WebApiResponse CreateJE_Shoudong([FromBody]int DocEntry)
        {
            try
            {
                var manager = new FI_JournalEntryManager();
                return manager.CreateJE_Shoudong(DocEntry);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}