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

            var holidays = dt.Rows[0]["Holidays"] == DBNull.Value ? 0 : Convert.ToDecimal(dt.Rows[0]["Holidays"]);
            var restDays = dt.Rows[0]["RestDays"] == DBNull.Value ? 0 : Convert.ToDecimal(dt.Rows[0]["RestDays"]);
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
        /// 获取指定用户当前月份的请假时长
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCurrentMonthLeave(int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            var sql = $@"SELECT Hours,Days FROM [GetCurrentMonthLeave] Where CompanyId = '{user.CompanyId}' And CreatorId = {currentUserId}";
            var parser = new BusinessObjectParser();
            var dt = parser.ExecuteDataTable(sql);
            if (dt.Rows.Count > 0)
            {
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
            else
            {
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = new
                    {
                        hours = 0,
                        days = 0
                    }
                };
            }
        }

        /// <summary>
        /// 获取指定用户当前月份的加班时长及餐补
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCurrentMonthExtraWorkAndMeals(int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            var sql = $@"select CompanyId,CreatorId,ExtraWorkType,Sum(hours) Hours,Sum(Meal) Meals
                        from CurrentMonthExtraWork
                        Where CompanyId = '{user.CompanyId}' And CreatorId = {currentUserId}
                        group by CompanyId,CreatorId,ExtraWorkType";
            var parser = new BusinessObjectParser();
            var dt = parser.ExecuteDataTable(sql);
            if (dt.Rows.Count > 0)
            {
                var objs = new List<object>();
                foreach (System.Data.DataRow row in dt.Rows)
                {
                    objs.Add(new
                    {
                        type = row["ExtraWorkType"],
                        hours = Convert.ToDecimal(row["Hours"]),
                        meals = Convert.ToDecimal(row["Meals"])
                    });
                }
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = objs
                };
            }
            else
            {
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = new
                    {
                        type = "",
                        hours = 0,
                        meals = 0
                    }
                };
            }
        }


    }
}
