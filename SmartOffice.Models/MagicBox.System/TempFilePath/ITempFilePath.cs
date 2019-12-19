using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 临时文件路径
    /// </summary>
    public interface ITempFilePath : IBusinessObjectBase , IMasterData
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
        /// 编码
        /// </summary>
        System.String  Code { get; set; }

        /// <summary>
        /// 文件名
        /// </summary>
        System.String FileName { get; set; }

        /// <summary>
        /// 文件路径
        /// </summary>
        System.String  FilePath { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}