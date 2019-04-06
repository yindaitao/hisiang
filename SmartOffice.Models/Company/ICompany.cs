using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 公司
    /// </summary>
    public interface ICompany : IBusinessObjectBase , IMasterData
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
        /// 编码
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 简称
        /// </summary>
        System.String  ShortName { get; set; }
        
        /// <summary>
        /// 公司注册日期
        /// </summary>
        System.DateTime?  RegiesterDate { get; set; }
        
        /// <summary>
        /// 公司法人
        /// </summary>
        System.String  Corporation { get; set; }
        
        /// <summary>
        /// 公司概述
        /// </summary>
        System.String  Summary { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}