using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 薪资变动日志集合
    /// </summary>
    public class EmployeeSalaryChangeLogs : BusinessObjectListBase<IEmployee, EmployeeSalaryChangeLog>, IEmployeeSalaryChangeLogs
    {
        /// <summary>
        /// 薪资变动日志集合构造函数
        /// </summary>
        public EmployeeSalaryChangeLogs(IEmployee parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override EmployeeSalaryChangeLog New()
        {
            var line = new EmployeeSalaryChangeLog();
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
