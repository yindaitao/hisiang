using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 业务单据日期字段
    /// </summary>
    public interface IBusinessObjectDateField : IBusinessObjectBase , IMasterData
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
        /// 单据编码
        /// </summary>
        System.String  BusinessObject { get; set; }
        
        /// <summary>
        /// 单据名称
        /// </summary>
        System.String  BusinessObjectName { get; set; }
        
        /// <summary>
        /// 字段中文名
        /// </summary>
        System.String  Field { get; set; }
        
        /// <summary>
        /// 字段英文名
        /// </summary>
        System.String  Name { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}