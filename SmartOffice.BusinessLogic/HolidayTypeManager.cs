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

            var sql = $@"EXEC GetRestDaysForHolidayTypeAndUser '{HolidayCode}',{currentUserId}";
            var parser = new BusinessObjectParser();
            var result = parser.ExecuteScalar(sql);
            var restDays = Convert.ToDecimal(result.ToString());
            return new WebApiResponse
            {
                RecordCount = 1,
                data = restDays
            };
        }

    }
}
