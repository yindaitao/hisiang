using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 职位福利待遇集合
    /// </summary>
    public class HolidayTypeLines : BusinessObjectListBase<IHolidayType, HolidayTypeLine>, IHolidayTypeLines
    {
        /// <summary>
        /// 职位福利待遇集合构造函数
        /// </summary>
        public HolidayTypeLines(IHolidayType parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override HolidayTypeLine New()
        {
            var line = new HolidayTypeLine();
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
				
                ralation.Add("Code", "Code");
				
                return ralation;
            }
        }
    }
}
