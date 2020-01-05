using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工资构成（基本项目）
    /// </summary>
    public interface ISalaryBaseItem : IBusinessObjectBase, IMasterData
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
        /// 编码
        /// </summary>
        System.String Code { get; set; }

        /// <summary>
        /// 名称
        /// </summary>
        System.String Name { get; set; }

        /// <summary>
        /// 薪资类型
        /// </summary>
        Enumerator.emSalaryType SalaryType { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}