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
    /// 假期类型
    /// </summary>
    [Authorize]
    public class HolidayTypeController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/HolidayType/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new HolidayTypeManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取指定用户，指定假期可休息的天数(获取存量表)
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/HolidayType/GetRestDays")]
        public WebApiResponse GetRestDaysForHolidayTypeAndUser(CalcRestDaysRqParam entity)//[FromBody]string HolidayCode)
        {
            try
            {
                var manager = new HolidayTypeManager();
                return manager.GetRestDaysForHolidayTypeAndUser(entity.HolidayType, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取指定用户，指定假期可休息的天数（自动计算）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/HolidayType/GetRestDaysByCalc")]
        public WebApiResponse GetRestDaysForHolidayTypeAndUserByCalc(CalcRestDaysRqParam entity)
        {
            try
            {
                var manager = new HolidayTypeManager();
                return manager.GetRestDaysForHolidayTypeAndUserByCalc(entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取指定用户，指定假期可休息的天数
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/HolidayType/GetRestDays4Sys")]
        public WebApiResponse GetRestDays4Sys(GetRestDaysParam entity)
        {
            try
            {
                var manager = new HolidayTypeManager();
                return manager.GetRestDaysForHolidayTypeAndUser(entity.HolidayType, Convert.ToInt32(entity.UserId));
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取指定用户的请假时长
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/HolidayType/GetCurrentMonthLeave")]
        public WebApiResponse GetCurrentMonthLeave()
        {
            try
            {
                var manager = new HolidayTypeManager();
                return manager.GetCurrentMonthLeave(CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取指定用户当前月份的加班时长及餐补
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/HolidayType/GetCurrentMonthExtraWorkAndMeals")]
        public WebApiResponse GetCurrentMonthExtraWorkAndMeals()
        {
            try
            {
                var manager = new HolidayTypeManager();
                return manager.GetCurrentMonthExtraWorkAndMeals(CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取当前月份的外出和出差天数
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/HolidayType/GetCurrentMonthGooutAndTrip")]
        public WebApiResponse GetCurrentMonthGooutAndTrip()
        {
            try
            {
                var manager = new HolidayTypeManager();
                return manager.GetCurrentMonthGooutAndTrip(CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取当前一个月份的外出和出差天数,请假数据多条
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/HolidayType/GetCurrentMonthGooutAndTripList")]
        public WebApiResponse GetCurrentMonthGooutAndTripList()
        {
            try
            {
                var manager = new HolidayTypeManager();
                return manager.GetCurrentMonthGooutAndTripList(CurrentUserId);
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
        [Route("api/HolidayType/Save")]
        public WebApiResponse Save(HolidayType Entity)
        {
            try
            {
                var manager = new HolidayTypeManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }

    public class GetRestDaysParam
    {
        public string HolidayType { get; set; }

        public string UserId { get; set; }
    }
}