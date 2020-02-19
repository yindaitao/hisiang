using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批模板
    /// </summary>
    public interface IApprovalTemplate : IBusinessObjectBase, IMasterData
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
        /// 业务对象
        /// </summary>
        System.String BusinessType { get; set; }


        System.String BusinessTypeName { get; set; }
        /// <summary>
        /// 查询名称
        /// </summary>
        System.String QueryString { get; set; }

        /// <summary>
        /// 内外部类型
        /// </summary>
        MagicBoxEnumerator.emDocType DocType { get; set; }

        /// <summary>
        /// 外部连接库名称
        /// </summary>
        System.String ExternalFileName { get; set; }

        /// <summary>
        /// 外部连接库
        /// </summary>
        System.String ExternalDll { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 审批模板-创建者集合
        /// </summary>
        IApprovalTemplateOriginators ApprovalTemplateOriginators { get; }

        /// <summary>
        /// 审批模板-阶段集合
        /// </summary>
        IApprovalTemplateStages ApprovalTemplateStages { get; }

        #endregion
    }
}