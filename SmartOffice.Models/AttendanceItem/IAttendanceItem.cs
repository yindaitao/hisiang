using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 考勤项目
    /// </summary>
    public interface IAttendanceItem : IBusinessObjectBase , IMasterData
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
        /// 顺序号
        /// </summary>
        System.Int32?  VisibleOrder { get; set; }
        
        /// <summary>
        /// 代码
        /// </summary>
        System.String  FieldCode { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  FieldName { get; set; }
        
        /// <summary>
        /// EXCEL字段
        /// </summary>
        System.String  ExcelCol { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}