using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 其他打卡位置经纬度集合
    /// </summary>
    public class ExtraLongLatLines : BusinessObjectListBase<ISchedule, ExtraLongLatLine>, IExtraLongLatLines
    {
        /// <summary>
        /// 其他打卡位置经纬度集合构造函数
        /// </summary>
        public ExtraLongLatLines(ISchedule parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ExtraLongLatLine New()
        {
            var line = new ExtraLongLatLine();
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
