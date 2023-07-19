using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 出差
    /// </summary>
    public interface ITrip : IBusinessObjectBase , IDocument, IApprove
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
        /// 出差类型（国内，国外）
        /// </summary>
        Enumerator.emTripType TripType { get; set; }

        /// <summary>
        /// 出差补贴
        /// </summary>
        System.Decimal Allowance { get; set; }

        /// <summary>
        /// 出发时间
        /// </summary>
        System.DateTime  BeginDate { get; set; }
        
        /// <summary>
        /// 到达时间
        /// </summary>
        System.DateTime  EndDate { get; set; }
        
        /// <summary>
        /// 行程及交通工具
        /// </summary>
        System.String  BeginDateAndStartPlace { get; set; }
        
        /// <summary>
        /// 出差时长
        /// </summary>
        System.Decimal  TripHours { get; set; }
        
        /// <summary>
        /// 出差事由
        /// </summary>
        System.String  Cause { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String  Attachment { get; set; }
        
        /// <summary>
        /// 是否HR作废
        /// </summary>
        Enumerator.emYesOrNo  ISHRCancel { get; set; }
        
        /// <summary>
        /// HR作废理由
        /// </summary>
        System.String  HRCancelReason { get; set; }

        /// <summary>
        /// 是否关联差旅报销
        /// </summary>
        Enumerator.emYesOrNo IsBusinessTravel { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 出差同行人集合
        /// </summary>
        ITripCompanions TripCompanions { get; }
		
        #endregion
    }
}