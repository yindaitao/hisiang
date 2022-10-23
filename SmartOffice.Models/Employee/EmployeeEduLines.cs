using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 教育经历集合
    /// </summary>
    public class EmployeeEduLines : BusinessObjectListBase<IEmployee, EmployeeEduLine>, IEmployeeEduLines
    {
        /// <summary>
        /// 教育经历集合构造函数
        /// </summary>
        public EmployeeEduLines(IEmployee parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override EmployeeEduLine New()
        {
            var line = new EmployeeEduLine();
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
