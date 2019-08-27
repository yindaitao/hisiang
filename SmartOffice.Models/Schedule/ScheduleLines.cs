using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 排班管理-人员集合
    /// </summary>
    public class ScheduleLines : BusinessObjectListBase<ISchedule, ScheduleLine>, IScheduleLines
    {
        /// <summary>
        /// 排班管理-人员集合构造函数
        /// </summary>
        public ScheduleLines(ISchedule parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ScheduleLine New()
        {
            var line = new ScheduleLine();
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
				
                return ralation;
            }
        }
    }
}
