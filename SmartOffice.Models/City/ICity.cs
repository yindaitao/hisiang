using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 城市
    /// </summary>
    public interface ICity : IBusinessObjectBase , IMasterData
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
        /// 省编码
        /// </summary>
        System.String  ProvinceCode { get; set; }
        
        /// <summary>
        /// 省名称
        /// </summary>
        System.String  ProvinceName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}