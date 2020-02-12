using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 县级行政区域
    /// </summary>
    public interface ICounty : IBusinessObjectBase , IMasterData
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
        /// 已使用
        /// </summary>
        Enumerator.emYesOrNo  Used { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 英文名称
        /// </summary>
        System.String  ForeignName { get; set; }
        
        /// <summary>
        /// 地区编码
        /// </summary>
        System.String  CityCode { get; set; }
        
        /// <summary>
        /// 地区名称
        /// </summary>
        System.String  CityName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}