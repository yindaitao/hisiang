using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工作时间集合
    /// </summary>
    public class ScheduleWorkLines : BusinessObjectListBase<ISchedule, ScheduleWorkLine>, IScheduleWorkLines
    {
        /// <summary>
        /// 工作时间集合构造函数
        /// </summary>
        public ScheduleWorkLines(ISchedule parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ScheduleWorkLine New()
        {
            var line = new ScheduleWorkLine();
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
