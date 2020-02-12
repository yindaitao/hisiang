using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 客户收货人表集合
    /// </summary>
    public class CustomerConsignees : BusinessObjectListBase<ICustomer, CustomerConsignee>, ICustomerConsignees
    {
        /// <summary>
        /// 客户收货人表集合构造函数
        /// </summary>
        public CustomerConsignees(ICustomer parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override CustomerConsignee New()
        {
            var line = new CustomerConsignee();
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
