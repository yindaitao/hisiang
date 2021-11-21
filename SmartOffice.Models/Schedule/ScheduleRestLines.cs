using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 上班休息时间集合
    /// </summary>
    public class ScheduleRestLines : BusinessObjectListBase<IScheduleWorkLine, ScheduleRestLine>, IScheduleRestLines
    {
        /// <summary>
        /// 上班休息时间集合构造函数
        /// </summary>
        public ScheduleRestLines(IScheduleWorkLine parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ScheduleRestLine New()
        {
            var line = new ScheduleRestLine();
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
				
                ralation.Add("ScheduleCode", "ScheduleCode");
				
                ralation.Add("LineNum", "ParentLineNum");
				
                return ralation;
            }
        }
    }
}
