using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 客户开票信息表集合
    /// </summary>
    public class CustomerInvoices : BusinessObjectListBase<ICustomer, CustomerInvoice>, ICustomerInvoices
    {
        /// <summary>
        /// 客户开票信息表集合构造函数
        /// </summary>
        public CustomerInvoices(ICustomer parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override CustomerInvoice New()
        {
            var line = new CustomerInvoice();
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
