using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 费用报销申请
    /// </summary>
    public interface IReimbursementRequest : IBusinessObjectBase , IDocument, IApprove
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
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 图片路径
        /// </summary>
        System.String  Imgs { get; set; }
        
        /// <summary>
        /// 报销日期
        /// </summary>
        System.DateTime  DocDate { get; set; }
        
        /// <summary>
        /// 报销类型
        /// </summary>
        System.String  ReimbursementTypeCode { get; set; }
        
        /// <summary>
        /// 报销类型名称
        /// </summary>
        System.String  ReimbursementTypeName { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 费用报销申请明细集合
        /// </summary>
        IReimbursementRequestLines ReimbursementRequestLines { get; }
		
        #endregion
    }
}