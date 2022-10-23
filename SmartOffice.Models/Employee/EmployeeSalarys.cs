using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 薪资情况集合
    /// </summary>
    public class EmployeeSalarys : BusinessObjectListBase<IEmployee, EmployeeSalary>, IEmployeeSalarys
    {
        /// <summary>
        /// 薪资情况集合构造函数
        /// </summary>
        public EmployeeSalarys(IEmployee parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override EmployeeSalary New()
        {
            var line = new EmployeeSalary();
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
