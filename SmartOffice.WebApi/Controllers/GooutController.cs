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
    /// 外出/出差
    /// </summary>
    public class GooutController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Goout/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new GooutManager();
                return manager.APIController(request, CurrentUserId, "Goout", "CreatorId","UserId");
                //return manager.GetRecordsForCurrentUser(request, CurrentUserId);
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
        [HttpPost]
        [Route("api/Goout/Save")]
        public WebApiResponse Save(Goout Entity)
        {
            try
            {
                var manager = new GooutManager();
                //外出添加前验证
                if (Entity.UIStatus == Enumerator.emUIStatus.New)
                {
                    var response = manager.ValidateBeforeSave(Entity, CurrentUserId);
                    if (response.RecordCount <= 0)
                    {
                        return response;
                    }
                }
                return manager.Save(Entity, CurrentUserId);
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
        [Route("api/Goout/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new GooutManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}