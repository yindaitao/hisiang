using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models.Models
{
    /// <summary>
    /// 资产图片存储
    /// </summary>
    public interface IFixedAssetImageLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  AssetCode { get; set; }
        
        /// <summary>
        /// 存储路径
        /// </summary>
        System.String  ImagePath { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}