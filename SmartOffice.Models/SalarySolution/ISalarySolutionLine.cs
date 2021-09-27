using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 薪酬方案-员工
    /// </summary>
    public interface ISalarySolutionLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 员工编码
        /// </summary>
        System.String  EmployeeId { get; set; }
        
        /// <summary>
        /// 员工
        /// </summary>
        System.String  EmployeeName { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }
        
        /// <summary>
        /// 记账公司ID
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司简称
        /// </summary>
        System.String  InvCompanyShortName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}