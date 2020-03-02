using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 参会人员
    /// </summary>
    public interface INoticeLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 公司编码
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }
        
        /// <summary>
        /// 用户Id
        /// </summary>
        System.Int32?  UserId { get; set; }
        
        /// <summary>
        /// 使用人名称
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 是否查阅
        /// </summary>
        Enumerator.emYesOrNo  isRead { get; set; }
        
        /// <summary>
        /// 是否反馈
        /// </summary>
        Enumerator.emYesOrNo  isFeedback { get; set; }
        
        /// <summary>
        /// 反馈
        /// </summary>
        System.String  Feedback { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}