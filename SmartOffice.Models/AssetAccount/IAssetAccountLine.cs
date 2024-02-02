using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 资产图片存储
    /// </summary>
    public interface IAssetAccountLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 科目类型
        /// </summary>
        System.String  AccountType { get; set; }
        
        /// <summary>
        /// 科目代码
        /// </summary>
        System.String  AccountCode { get; set; }
        
        /// <summary>
        /// 科目名称
        /// </summary>
        System.String  AccountName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}