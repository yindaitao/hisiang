using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 支出类型
    /// </summary>
    public interface IExpendType : IBusinessObjectBase , IMasterData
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
        /// 代码
        /// </summary>
        System.String  ExpendTypeCode { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  ExpendTypeName { get; set; }
        
        /// <summary>
        /// 类型
        /// </summary>
        Enumerator.emDTExpendType  DataType { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}