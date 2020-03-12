using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 客户附件集合
    /// </summary>
    public class CustomerUploads : BusinessObjectListBase<ICustomer, CustomerUpload>, ICustomerUploads
    {
        /// <summary>
        /// 客户附件集合构造函数
        /// </summary>
        public CustomerUploads(ICustomer parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override CustomerUpload New()
        {
            var line = new CustomerUpload();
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
