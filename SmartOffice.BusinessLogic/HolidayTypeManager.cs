using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using SmartOffice.Models;
using System;
using System.Collections.Generic;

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
        /// 获取指定用户，指定假期可休息的天数(获取存量表)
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
            var restDaysUnit = string.IsNullOrEmpty(dt.Rows[0]["restDaysUnit"].ToString()) ? "" : dt.Rows[0]["restDaysUnit"].ToString();
            var MinQty = dt.Rows[0]["MinQty"] == DBNull.Value ? 0 : Convert.ToDecimal(dt.Rows[0]["MinQty"]);
            var MinQtyUnit = string.IsNullOrEmpty(dt.Rows[0]["MinQtyUnit"].ToString()) ? "" : dt.Rows[0]["MinQtyUnit"].ToString();
            var MaxQty = dt.Rows[0]["MaxQty"] == DBNull.Value ? 0 : Convert.ToDecimal(dt.Rows[0]["MaxQty"]);
            var MaxQtyUnit = string.IsNullOrEmpty(dt.Rows[0]["MaxQtyUnit"].ToString()) ? "" : dt.Rows[0]["MaxQtyUnit"].ToString();
            var MinRemark = string.IsNullOrEmpty(dt.Rows[0]["MinRemark"].ToString()) ? "" : dt.Rows[0]["MinRemark"].ToString();
            var MaxRemark = string.IsNullOrEmpty(dt.Rows[0]["MaxRemark"].ToString()) ? "" : dt.Rows[0]["MaxRemark"].ToString();
            return new WebApiResponse
            {
                RecordCount = 1,
                data = new
                {
                    holidays,
                    restDays,
                    restDaysUnit,
                    MinQty,
                    MinQtyUnit,
                    MaxQty,
                    MaxQtyUnit,
                    MinRemark,
                    MaxRemark
                }
            };

        }

        /// <summary>
        /// 获取指定用户，指定假期可休息的天数（自动计算）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetRestDaysForHolidayTypeAndUserByCalc(CalcRestDaysRqParam entity, int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            var sql = $@"EXEC P_CalcEveryOneRestDaysByHolidayType '{entity.HolidayType}',{entity.UserId},'{user.CompanyId}'";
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

        /// <summary>
        /// 获取当前月份的外出和出差天数
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCurrentMonthGooutAndTrip(int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            var sql = $@"EXEC SP_AttendanceRecord '{user.CompanyId}','{currentUserId}'";
            var parser = new BusinessObjectParser();
            var dt = parser.ExecuteDataTable(sql);
            var GooutNumber = Convert.ToDecimal(0);
            var TripNumber = Convert.ToDecimal(0);
            var LateNumber = Convert.ToDecimal(0);
            var EarlyNumber = Convert.ToDecimal(0);
            var AbsenceNumber = Convert.ToDecimal(0);
            var LeaveNumber = Convert.ToDecimal(0);
            if (dt.Rows.Count > 0)
            {
                foreach (System.Data.DataRow row in dt.Rows)
                {
                    var Goout = row["Goout"] == DBNull.Value ? 0 : Convert.ToDecimal(row["Goout"]);
                    GooutNumber = GooutNumber + Goout;
                    var Trip = row["Trip"] == DBNull.Value ? 0 : Convert.ToDecimal(row["Trip"]);
                    TripNumber = TripNumber + Trip;
                    var Late = row["Late"] == DBNull.Value ? 0 : Convert.ToDecimal(row["Late"]);
                    LateNumber = LateNumber + Late;
                    var Early = row["Early"] == DBNull.Value ? 0 : Convert.ToDecimal(row["Early"]);
                    EarlyNumber = EarlyNumber + Early;
                    var Absence = row["Absence"] == DBNull.Value ? 0 : Convert.ToDecimal(row["Absence"]);
                    AbsenceNumber = AbsenceNumber + Absence;
                    var Leave = row["Leave"] == DBNull.Value ? 0 : Convert.ToDecimal(row["Leave"]);
                    LeaveNumber = LeaveNumber + Leave;
                }
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = new
                    {
                        Goout = GooutNumber,
                        Trip = TripNumber,
                        Late = LateNumber,
                        Early = EarlyNumber,
                        Absence = AbsenceNumber,
                        Leave = LeaveNumber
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
                        Goout = 0,
                        Trip = 0,
                        Late = 0,
                        Early = 0,
                        Absence = 0,
                        Leave = 0
                    }
                };
            }
        }

        /// <summary>
        /// 获取当前一个月份的外出和出差天数,请假数据多条
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCurrentMonthGooutAndTripList(int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            var sql = $@"EXEC SP_AttendanceRecord '{user.CompanyId}','{currentUserId}'";
            var parser = new BusinessObjectParser();
            var dt = parser.ExecuteDataTable(sql);
            if (dt.Rows.Count > 0)
            {
                return new WebApiResponse
                {
                    RecordCount = dt.Rows.Count,
                    data = dt.Rows[0].Table
                };
            }
            else
            {
                throw new Exception("暂无数据");
            }
        }
    }
    public class CalcRestDaysRqParam
    {
        public string HolidayType { get; set; }
        public int UserId { get; set; }
    }

}
