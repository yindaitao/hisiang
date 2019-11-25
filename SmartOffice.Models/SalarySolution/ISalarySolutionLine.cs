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
        /// 同行人Id
        /// </summary>
        System.Int32?  EmployeeId { get; set; }
        
        /// <summary>
        /// 同行人名称
        /// </summary>
        System.String  EmployeeName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}