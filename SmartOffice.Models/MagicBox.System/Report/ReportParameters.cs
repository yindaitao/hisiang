using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 报表参数集合
    /// </summary>
    public class ReportParameters : BusinessObjectListBase<IReport, ReportParameter>, IReportParameters
    {
        /// <summary>
        /// 报表参数集合构造函数
        /// </summary>
        public ReportParameters(IReport parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ReportParameter New()
        {
            var line = new ReportParameter();
            this.Add(line);
            return line;
        }
        /// <summary>
        /// 主对象与子对象的关系映射
        /// </summary>
        public override IDictionary<string, string> RelationMapping
        {
            get
            {
                var ralation = new Dictionary<string, string>();
				
                ralation.Add("DocEntry", "DocEntry");
				
                return ralation;
            }
        }
    }
}
