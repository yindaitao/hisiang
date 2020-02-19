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
    /// 凭证模板
    /// </summary>
    [Authorize]
    public class JESettingController : ApiControllerManager
    {

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/JESetting/GetNewCode")]
        public string GetNewResourceId()
        {
            try
            {
                var manager = new JESettingManager();
                return manager.GetNewCode();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
                throw;
            }
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/JESetting/GetRecords")]
        public WebApiResponse GetJESettingList(WebApiRequest request)
        {
            try
            {
                var manager = new JESettingManager();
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
        [Route("api/JESetting/Save")]
        public WebApiResponse Save(JESetting Entity)
        {
            try
            {
                var manager = new JESettingManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}