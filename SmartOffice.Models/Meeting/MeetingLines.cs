using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 参会人员集合
    /// </summary>
    public class MeetingLines : BusinessObjectListBase<IMeeting, MeetingLine>, IMeetingLines
    {
        /// <summary>
        /// 参会人员集合构造函数
        /// </summary>
        public MeetingLines(IMeeting parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override MeetingLine New()
        {
            var line = new MeetingLine();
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
