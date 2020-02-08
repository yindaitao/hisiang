using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 业务伙伴-属性集合
    /// </summary>
    public class CustomerProperties : BusinessObjectListBase<ICustomer, CustomerProperty>, ICustomerProperties
    {
        /// <summary>
        /// 业务伙伴-属性集合构造函数
        /// </summary>
        public CustomerProperties(ICustomer parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override CustomerProperty New()
        {
            var line = new CustomerProperty();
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
				
                ralation.Add("CustCode", "CustCode");
				
                return ralation;
            }
        }
    }
}
