using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 可用倒休记录-日志集合
    /// </summary>
    public class AvailableRemainHolidayLines : BusinessObjectListBase<IAvailableRemainHoliday, AvailableRemainHolidayLine>, IAvailableRemainHolidayLines
    {
        /// <summary>
        /// 可用倒休记录-日志集合构造函数
        /// </summary>
        public AvailableRemainHolidayLines(IAvailableRemainHoliday parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override AvailableRemainHolidayLine New()
        {
            var line = new AvailableRemainHolidayLine();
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
