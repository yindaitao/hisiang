using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批记录
    /// </summary>
    public interface IApprovalNote : IBusinessObjectBase, IDocument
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
        /// 业务类型
        /// </summary>
        System.String BusinessType { get; set; }

        /// <summary>
        /// 业务类型名称
        /// </summary>
        System.String BusinessTypeName { get; set; }

        /// <summary>
        /// 业务类型
        /// </summary>
        System.String AssemblyName { get; set; }

        /// <summary>
        /// 单据主键字段
        /// </summary>
        System.String BusinessOrderKey { get; set; }

        /// <summary>
        /// 单据编号
        /// </summary>
        System.String BusinessOrderNo { get; set; }

        /// <summary>
        /// 发起人
        /// </summary>
        System.Int32 Originator { get; set; }

        /// <summary>
        /// 发起人
        /// </summary>
        System.String OriginatorName { get; set; }

        /// <summary>
        /// 模板
        /// </summary>
        System.String Template { get; set; }

        /// <summary>
        /// 审批阶段
        /// </summary>
        System.String ApprovalStage { get; set; }

        /// <summary>
        /// 审批人
        /// </summary>
        System.Int32 Approver { get; set; }

        /// <summary>
        /// 审批人
        /// </summary>
        System.String ApproverName { get; set; }

        /// <summary>
        /// 审批状态
        /// </summary>
        MagicBoxEnumerator.emApproveStatus ApproveStatus { get; set; }

        /// <summary>
        /// 审批时间
        /// </summary>
        System.DateTime? ApprovalTime { get; set; }

        /// <summary>
        /// 审批意见
        /// </summary>
        System.String ApprovalComments { get; set; }

        /// <summary>
        /// 业务对象名称
        /// </summary>
        System.String BusinessObjectName { get; set; }

        /// <summary>
        /// 业务对象Model类型
        /// </summary>
        System.String BusinessObjectType { get; set; }

        /// <summary>
        /// 业务对象模板路径
        /// </summary>
        System.String BusienssObjectHtml { get; set; }

        /// <summary>
        /// 审批单据类型
        /// </summary>
        MagicBoxEnumerator.emApproveType ApproveType { get; set; }

        /// <summary>
        /// 内容类型
        /// </summary>
        MagicBoxEnumerator.emContentType? ContentType { get; set; }

        /// <summary>
        /// 审批内容
        /// </summary>
        System.String RequestContent { get; set; }

        /// <summary>
        /// 参数1
        /// </summary>
        System.String ref1 { get; set; }

        /// <summary>
        /// 参数2
        /// </summary>
        System.String ref2 { get; set; }

        /// <summary>
        /// 参数3
        /// </summary>
        System.String ref3 { get; set; }

        /// <summary>
        /// 参数4
        /// </summary>
        System.String ref4 { get; set; }

        /// <summary>
        /// 参数5
        /// </summary>
        System.String ref5 { get; set; }

        /// <summary>
        /// 报销日期--FRP类型单据不一定展示
        /// </summary>
        System.String DocDate { get; set; }

        /// <summary>
        /// 费用类型--FRP类型单据不一定展示
        /// </summary>
        System.String CostTypeName { get; set; }

        /// <summary>
        /// 费用明细--FRP类型单据不一定展示
        /// </summary>
        System.String ReimTypeName { get; set; }

        /// <summary>
        /// 需支付金额--FRP类型单据不一定展示
        /// </summary>
        System.String PayAmount { get; set; }

        /// <summary>
        /// 其他信息 多为外部单据 date1
        /// </summary>
        System.DateTime? date1 { get; set; }

        /// <summary>
        /// 附件名称
        /// </summary>
        System.String AttachmentName { get; set; }


        /// <summary>
        /// 附件路径
        /// </summary>
        System.String AttachmentPath { get; set; }

        /// <summary>
        /// 抄送
        /// </summary>
        MagicBoxEnumerator.emYesOrNo isCarbonCopy { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}