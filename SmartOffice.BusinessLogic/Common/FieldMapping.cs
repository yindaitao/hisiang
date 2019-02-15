using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Core;

namespace NewMediaOperationalPlatform.BusinessLogic
{
    public class FieldMapping
    {
        /// <summary>
        /// UI对应字段
        /// </summary>
        public string UIField { get; set; }
        /// <summary>
        /// DI对应字段
        /// </summary>
        public string DIField { get; set; }
        /// <summary>
        /// 需要转换的业务对象
        /// </summary>
        public Type BusinessObject { get; set; }

        /// <summary>
        /// UI对应的检索字段
        /// </summary>
        public string SearchField { get; set; }

        /// <summary>
        /// DI对应的检索字段
        /// </summary>
        public string GetFieldValue { get; set; }

        /// <summary>
        /// 操作符
        /// </summary>
        public emOperateSymbol Operation { get; set; }

        /// <summary>
        /// 字段转换类型
        /// </summary>
        public FieldConvertType ConvertType { get; set; }

        /// <summary>
        /// 多级字段映射
        /// </summary>
        public FieldMapping ChildrenFieldMapping { get; set; }

    }

    /// <summary>
    /// 字段转换类型
    /// </summary>
    public enum FieldConvertType
    {
        /// <summary>
        /// 字段名称
        /// </summary>
        FieldName,
        /// <summary>
        /// 字段值
        /// </summary>
        FieldValue,
    }
}
