using MagicBox;
using MagicBox.Common.JSONConverter;
using MagicBox.Core;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 报表参数
    /// </summary>
    public class ReportSetting
    {
        /// <summary>
        /// 报表Id
        /// </summary>
        public int ReportId { get; set; }
        /// <summary>
        /// 报表名称
        /// </summary>
        public string ReportName { get; set; }
        /// <summary>
        /// 报表参数
        /// </summary>
        public List<QueryParameter> ReportParameters { get; set; }
    }

    /// <summary>
    /// 查询参数
    /// </summary>
    public class QueryParameter
    {
        /// <summary>
        /// 原字符串
        /// </summary>
        public string PlainData { get; set; }

        /// <summary>
        /// 参数描述
        /// </summary>
        public string Description { get; set; }

        /// <summary>
        /// 参数值
        /// </summary>
        public object ParameterValue { get; set; }

        /// <summary>
        /// 参数类型
        /// </summary>
        public string ParameterTpye { get; set; }

        /// <summary>
        /// 关系符
        /// </summary>
        [JsonConverter(typeof(CustomEnumConverter))]
        public Relationship? Relationship { get; set; }
        
        /// <summary>
        /// 是否多选
        /// </summary>
        [JsonConverter(typeof(CustomEnumConverter))]
        public MagicBox.MagicBoxEnumerator.emChooseType? ChooseType { get; set; }
        
        /// <summary>
        /// 操作符
        /// </summary>
        public string Operation { get; set; }

        /// <summary>
        /// 是否分组
        /// </summary>
        [JsonConverter(typeof(CustomEnumConverter))]
        public Enumerator.emYesOrNo? IsGroup { get; set; }
    }
}
