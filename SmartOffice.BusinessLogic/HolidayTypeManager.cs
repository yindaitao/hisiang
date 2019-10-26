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
    }
}
