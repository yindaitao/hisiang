using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工资表-员工集合
    /// </summary>
    public class SalaryLines : BusinessObjectListBase<ISalary, SalaryLine>, ISalaryLines
    {
        /// <summary>
        /// 工资表-员工集合构造函数
        /// </summary>
        public SalaryLines(ISalary parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override SalaryLine New()
        {
            var line = new SalaryLine();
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
