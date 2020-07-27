using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 付款明细集合
    /// </summary>
    public class PaymentLines : BusinessObjectListBase<IPayment, PaymentLine>, IPaymentLines
    {
        /// <summary>
        /// 付款明细集合构造函数
        /// </summary>
        public PaymentLines(IPayment parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override PaymentLine New()
        {
            var line = new PaymentLine();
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
