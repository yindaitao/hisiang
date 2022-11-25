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
    /// 考勤项目
    /// </summary>
    [Authorize]
    public class AttendanceItemController : ApiControllerManager
    {


        /// <summary>
        /// 获取数据（报销类型）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/AttendanceItem/GetRecords")]
        public WebApiResponse GetCustomerList(WebApiRequest request)
        {
            try
            {
                var manager = new AttendanceItemManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
                //return manager.GetRecords(request);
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
        [Route("api/AttendanceItem/Save")]
        public WebApiResponse Save(IList<AttendanceItem> EntityList)
        {
            try
            {
                var manager = new AttendanceItemManager();
                return manager.Save(EntityList, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}