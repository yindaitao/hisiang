using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 假期类型
    /// </summary>
    public class HolidayTypeManager : DocumentData<HolidayType>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(HolidayType entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// 获取指定用户，指定假期可休息的天数
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetRestDaysForHolidayTypeAndUser(string HolidayCode, int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            var sql = $@"EXEC GetRestDaysForHolidayTypeAndUser '{HolidayCode}',{currentUserId},'{user.CompanyId}'";
            var parser = new BusinessObjectParser();
            var dt = parser.ExecuteDataTable(sql);
            var holidays = Convert.ToDecimal(dt.Rows[0]["Holidays"]);
            var restDays = Convert.ToDecimal(dt.Rows[0]["RestDays"]);
            return new WebApiResponse
            {
                RecordCount = 1,
                data = new
                {
                    holidays,
                    restDays
                }
            };
        }

        /// <summary>
        /// 获取指定用户的请假时长
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCurrentMonthLeave(int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            var sql = $@"SELECT * FROM [GetCurrentMonthLeave] Where CompanyId = '{user.CompanyId}' And CreatorId = {currentUserId}";
            var parser = new BusinessObjectParser();
            var dt = parser.ExecuteDataTable(sql);
            var hours = Convert.ToDecimal(dt.Rows[0]["Hours"]);
            var days = Convert.ToDecimal(dt.Rows[0]["Days"]);
            return new WebApiResponse
            {
                RecordCount = 1,
                data = new
                {
                    hours,
                    days
                }
            };
        }
    }
}
