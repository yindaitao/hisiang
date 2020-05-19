using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{

    public enum ResultType
    {
        Count,
        Data
    }
    /// <summary>
    /// 报表返回结果
    /// </summary>
    public class ReportResult
    {
        /// <summary>
        /// 返回类型
        /// </summary>
        public ResultType Type { get; set; }
        /// <summary>
        /// 记录数
        /// </summary>
        public int RecordCount { get; set; }
        /// <summary>
        /// 字段集合
        /// </summary>
        public List<Field> fields { get; set; }
        /// <summary>
        /// 数据
        /// </summary>
        public DataTable data { get; set; }

    }

    /// <summary>
    /// 字段
    /// </summary>
    public class Field
    {
        /// <summary>
        /// 索引
        /// </summary>
        public int index { get; set; }
        /// <summary>
        /// 是否参与合计
        /// </summary>
        public bool issum { get; set; }
        /// <summary>
        /// 字段名称
        /// </summary>
        public string Name { get; set; }
        /// <summary>
        /// 是否允许编辑
        /// </summary>
        public bool IsEdit { get; set; }
    }
}
