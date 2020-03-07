using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 薪酬方案-权限用户
    /// </summary>
    public interface ISalaryAuthorLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 用户编码
        /// </summary>
        System.String  UserId { get; set; }
        
        /// <summary>
        /// 员工名称
        /// </summary>
        System.String  UserName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}