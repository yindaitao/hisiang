using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 排班管理-人员
    /// </summary>
    public interface IScheduleLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 排班编码
        /// </summary>
        System.String  ScheduleCode { get; set; }
        
        /// <summary>
        /// 员工Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 员工
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 公司编码
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}