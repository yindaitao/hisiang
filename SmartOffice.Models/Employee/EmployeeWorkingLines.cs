using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工作经历集合
    /// </summary>
    public class EmployeeWorkingLines : BusinessObjectListBase<IEmployee, EmployeeWorkingLine>, IEmployeeWorkingLines
    {
        /// <summary>
        /// 工作经历集合构造函数
        /// </summary>
        public EmployeeWorkingLines(IEmployee parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override EmployeeWorkingLine New()
        {
            var line = new EmployeeWorkingLine();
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

                ralation.Add("CompanyId", "CompanyId");

                ralation.Add("EmployeeId", "EmployeeId");
				
                return ralation;
            }
        }
    }
}
