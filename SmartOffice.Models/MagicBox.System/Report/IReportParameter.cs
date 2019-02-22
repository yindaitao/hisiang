using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 报表参数
    /// </summary>
    public interface IReportParameter : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 原数据
        /// </summary>
        System.String  PlainData { get; set; }
        
        /// <summary>
        /// 选择类型
        /// </summary>
        MagicBoxEnumerator.emChooseType  ChooseType { get; set; }
        
        /// <summary>
        /// 参数类型
        /// </summary>
        MagicBoxEnumerator.emParameterType  ParameterType { get; set; }
        
        /// <summary>
        /// 默认值
        /// </summary>
        System.String  DefaultValue { get; set; }
        
        /// <summary>
        /// 可选值类型
        /// </summary>
        MagicBoxEnumerator.emSelectValueType?  SelectValueType { get; set; }
        
        /// <summary>
        /// 可选值
        /// </summary>
        System.String  SelectValue { get; set; }
        
        /// <summary>
        /// 选择字段
        /// </summary>
        System.String  SelectFieldName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}