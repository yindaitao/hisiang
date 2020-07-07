using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 请假
    /// </summary>
    public interface ILeave : IBusinessObjectBase , IDocument, IApprove
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 部门代码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 记账公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 审批人
        /// </summary>
        System.String  Approvers { get; set; }
        
        /// <summary>
        /// 开始时间
        /// </summary>
        System.DateTime  BeginDate { get; set; }
        
        /// <summary>
        /// 结束时间
        /// </summary>
        System.DateTime  EndDate { get; set; }
        
        /// <summary>
        /// 请假时长
        /// </summary>
        System.Decimal  LeaveHours { get; set; }
        
        /// <summary>
        /// 请假时长文字
        /// </summary>
        Enumerator.emLeaveDate  LeaveHoursText { get; set; }
        
        /// <summary>
        /// 请假类型
        /// </summary>
        System.String  HolidayType { get; set; }
        
        /// <summary>
        /// 请假类型描述
        /// </summary>
        System.String  HolidayTypeName { get; set; }
        
        /// <summary>
        /// 请假事由
        /// </summary>
        System.String  Cause { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String  Attachment { get; set; }
        
        /// <summary>
        /// 是否加班倒休
        /// </summary>
        Enumerator.emYesOrNo  IsChangeShifts { get; set; }
        
        /// <summary>
        /// 是否HR作废
        /// </summary>
        Enumerator.emYesOrNo  ISHRCancel { get; set; }
        
        /// <summary>
        /// HR作废理由
        /// </summary>
        System.String  HRCancelReason { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}