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
        /// 出差详情
        /// </summary>
        System.String BeginDateAndStartPlace { get; set; }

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
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 出差同行人集合
        /// </summary>
        ITripCompanions TripCompanions { get; }
		
        #endregion
    }
}