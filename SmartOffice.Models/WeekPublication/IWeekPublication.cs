using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// WeekPublication
    /// </summary>
    public interface IWeekPublication : IBusinessObjectBase , IDocument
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
        /// 公司编码
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  CompanyName { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 明细集合
        /// </summary>
        IWeekPublicationLines WeekPublicationLines { get; }
		
        #endregion
    }
}