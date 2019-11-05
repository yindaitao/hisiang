using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 假期类型
    /// </summary>
    public interface IHolidayType : IBusinessObjectBase, IMasterData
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
        /// 部门代码
        /// </summary>
        System.String OrganizationCode { get; set; }

        /// <summary>
        /// 部门名称
        /// </summary>
        System.String OrganizationName { get; set; }

        /// <summary>
        /// 编码
        /// </summary>
        System.String Code { get; set; }

        /// <summary>
        /// 名称
        /// </summary>
        System.String Name { get; set; }

        /// <summary>
        /// 是否带薪
        /// </summary>
        Enumerator.emYesOrNo isSalary { get; set; }

        /// <summary>
        /// 按等级管理
        /// </summary>
        Enumerator.emYesOrNo isLevel { get; set; }

        /// <summary>
        /// 天数
        /// </summary>
        System.Int32? Qty { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 职位福利待遇集合
        /// </summary>
        IHolidayTypeLines HolidayTypeLines { get; }

        #endregion
    }
}