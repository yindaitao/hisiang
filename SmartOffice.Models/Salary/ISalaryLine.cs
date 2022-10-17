using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工资表-员工
    /// </summary>
    public interface ISalaryLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 字段名称
        /// </summary>
        System.String  FieldCode { get; set; }
        
        /// <summary>
        /// 项目名称
        /// </summary>
        System.String  FieldName { get; set; }
        
        /// <summary>
        /// 值
        /// </summary>
        System.Decimal?  Value { get; set; }

        /// <summary>
        /// 值
        /// </summary>
        System.String OtherValue { get; set; }

        /// <summary>
        /// 是否允许终端显示
        /// </summary>
        Enumerator.emYesOrNo  IsShowInClient { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}