using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 考勤表-汇总集合
    /// </summary>
    public class AttendanceRecordTotalLines : BusinessObjectListBase<IAttendanceRecord, AttendanceRecordTotalLine>, IAttendanceRecordTotalLines
    {
        /// <summary>
        /// 考勤表-汇总集合构造函数
        /// </summary>
        public AttendanceRecordTotalLines(IAttendanceRecord parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override AttendanceRecordTotalLine New()
        {
            var line = new AttendanceRecordTotalLine();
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
