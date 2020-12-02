using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 凭证模板行
    /// </summary>
    public interface IJESettingLine : IBusinessObjectBase, IMasterDataLine
    {
        #region properties

        /// <summary>
        /// 编码
        /// </summary>
        System.String JECode { get; set; }

        /// <summary>
        /// 报销类型
        /// </summary>
        System.String ReimbursementTypeCode { get; set; }

        /// <summary>
        /// 报销类型名称
        /// </summary>
        System.String ReimbursementTypeName { get; set; }

        /// <summary>
        /// 记账类型（财务费用发生时）
        /// </summary>
        Enumerator.emJEType? JEType { get; set; }

        ///// <summary>
        ///// 比例
        ///// </summary>
        //System.Decimal Percentage { get; set; }

        /// <summary>
        /// 记账科目代码
        /// </summary>
        System.String AcctCode { get; set; }

        /// <summary>
        /// 记账科目名称
        /// </summary>
        System.String AcctName { get; set; }

        /// <summary>
        /// 启用现金流
        /// </summary>
        Enumerator.emYesOrNo? isCashFlow { get; set; }

        /// <summary>
        /// 启用业务伙伴核算
        /// </summary>
        Enumerator.emYesOrNo? isBusinessPartner { get; set; }

        /// <summary>
        /// 启用部门核算
        /// </summary>
        Enumerator.emYesOrNo? isDepartment { get; set; }

        /// <summary>
        /// 启用人员核算
        /// </summary>
        Enumerator.emYesOrNo? isPerson { get; set; }

        /// <summary>
        /// 启用项目核算
        /// </summary>
        Enumerator.emYesOrNo? isProject { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}