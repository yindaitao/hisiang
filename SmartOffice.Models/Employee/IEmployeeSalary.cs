using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 薪资情况
    /// </summary>
    public interface IEmployeeSalary : IBusinessObjectBase , IMasterDataLine
    {
        #region properties

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 工号
        /// </summary>
        System.String EmployeeId { get; set; }

        /// <summary>
        /// 薪资项目
        /// </summary>
        System.String  SBICode { get; set; }
        
        /// <summary>
        /// 薪资项目
        /// </summary>
        System.String  SBIName { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}