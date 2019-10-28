using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 外出/出差
    /// </summary>
    public interface IGoout : IBusinessObjectBase, IDocument, IApprove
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
        /// 审批流水号
        /// </summary>
        System.Int32? ApproveNoteEntry { get; set; }

        /// <summary>
        /// 类型描述
        /// </summary>
        Enumerator.emGooutType GooutType { get; set; }

        /// <summary>
        /// 开始时间
        /// </summary>
        System.DateTime BeginDate { get; set; }

        /// <summary>
        /// 结束时间
        /// </summary>
        System.DateTime EndDate { get; set; }

        /// <summary>
        /// 外出时长
        /// </summary>
        System.Decimal Hours { get; set; }

        /// <summary>
        /// 外出时长文字
        /// </summary>
        Enumerator.emLeaveDate GooutHoursText { get; set; }

        /// <summary>
        /// 外出事由
        /// </summary>
        System.String Cause { get; set; }

        /// <summary>
        /// 附件
        /// </summary>
        System.String Attachment { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}