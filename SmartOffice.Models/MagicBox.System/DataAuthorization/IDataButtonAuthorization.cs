using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 数据按钮权限
    /// </summary>
    public interface IDataButtonAuthorization : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.Int32  Code { get; set; }
        
        /// <summary>
        /// 按钮名称
        /// </summary>
        System.String  BtnName { get; set; }
        
        /// <summary>
        /// 按钮样式
        /// </summary>
        System.String  BtnClass { get; set; }
        
        /// <summary>
        /// 按钮执行方法
        /// </summary>
        System.String  BtnFunction { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}