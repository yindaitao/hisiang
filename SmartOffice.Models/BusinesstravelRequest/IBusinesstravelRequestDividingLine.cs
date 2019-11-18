using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅费报销分摊指定明细
    /// </summary>
    public interface IBusinessTravelRequestDividingLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 数量
        /// </summary>
        System.Int32?  Count { get; set; }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }
        
        /// <summary>
        /// 分摊人Id
        /// </summary>
        System.Int32?  EmployeeId { get; set; }
        
        /// <summary>
        /// 分摊人名称
        /// </summary>
        System.String EmployeeName { get; set; }
        
        /// <summary>
        /// 发生日期
        /// </summary>
        System.DateTime?  DocDate { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}