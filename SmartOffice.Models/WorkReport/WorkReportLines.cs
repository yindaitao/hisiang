using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 汇报接收人指定明细集合
    /// </summary>
    public class WorkReportLines : BusinessObjectListBase<IWorkReport, WorkReportLine>, IWorkReportLines
    {
        /// <summary>
        /// 汇报接收人指定明细集合构造函数
        /// </summary>
        public WorkReportLines(IWorkReport parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override WorkReportLine New()
        {
            var line = new WorkReportLine();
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
