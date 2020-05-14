using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using SmartOffice.Models;
using System;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 每人每天排班记录
    /// </summary>
    public class EveryUserDayScheduleLogManager : DocumentData<EveryUserDayScheduleLog>
    {
        /// <summary>
        /// 备份每人每天的排班
        /// </summary>
        /// <param name="request"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse BakEveryUserDayScheduleLog(WebApiRequest request, int CurrentUserId)
        {
            var user = UserManager.GetUser(CurrentUserId);
            string strSql = "exec P_BakEveryUserDayScheduleInfo '" + user.CompanyId + "'," + CurrentUserId + ",''";
            var parser = new BusinessObjectParser();
            var tab = parser.ExecuteDataTable(strSql);
            if (tab == null || tab.Rows.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = "失败" };
            }
            if (tab.Rows[0]["Status"].ToString() == "error")
            {
                return new WebApiResponse() { RecordCount = 0, data = tab.Rows[0]["MessageInfo"].ToString() };
            }
            if (tab.Rows[0]["Status"].ToString() == "success")
            {
                return new WebApiResponse() { RecordCount = 1, data = tab.Rows[0]["MessageInfo"].ToString() };
            }
            return new WebApiResponse() { RecordCount = 0, data = "失败" };
        }

        /// <summary>
        /// 服务程序自动扫描计算每人年假是否需要累加
        /// </summary>
        /// <param name="request"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse RunServicesCycleCalculationEveryUserNJ(WebApiRequest request, int CurrentUserId)
        {
            var user = UserManager.GetUser(CurrentUserId);
            string strSql = "exec P_CycleCalculationEveryUserNJ  '','" + user.CompanyId + "'";
            var parser = new BusinessObjectParser();
            var tab = parser.ExecuteDataTable(strSql);
            if (tab == null || tab.Rows.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = "失败" };
            }
            if (tab.Rows[0]["Status"].ToString() == "error")
            {
                return new WebApiResponse() { RecordCount = 0, data = tab.Rows[0]["MessageInfo"].ToString() };
            }
            if (tab.Rows[0]["Status"].ToString() == "success")
            {
                return new WebApiResponse() { RecordCount = 1, data = tab.Rows[0]["MessageInfo"].ToString() };
            }
            return new WebApiResponse() { RecordCount = 0, data = "失败" };
        }
    }
}
