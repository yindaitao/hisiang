using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.Models
{
    /// <summary>
    /// 公休时间表
    /// </summary>
    public interface IHolidaySchedule : IBusinessObjectBase, IMasterData
    {
        #region properties

        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String Creator { get; set; }

        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String Updator { get; set; }

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 年度
        /// </summary>
        System.String Year { get; set; }

        /// <summary>
        /// 日期
        /// </summary>
        System.DateTime Date { get; set; }

        /// <summary>
        /// 假期名称
        /// </summary>
        System.String Name { get; set; }

        /// <summary>
        /// 公休类型
        /// </summary>
        Enumerator.emScheduleType ScheduleType { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}
