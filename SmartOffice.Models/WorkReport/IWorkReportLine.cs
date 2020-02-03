using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 汇报接收人指定明细
    /// </summary>
    public interface IWorkReportLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 汇报接收人Id
        /// </summary>
        System.String  EmployeeId { get; set; }
        
        /// <summary>
        /// 汇报接收人名称
        /// </summary>
        System.String  EmployeeName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}