using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 冲应付款明细集合
    /// </summary>
    public class PaymentAccountsPayableLines : BusinessObjectListBase<IPayment, PaymentAccountsPayableLine>, IPaymentAccountsPayableLines
    {
        /// <summary>
        /// 冲应付款明细集合构造函数
        /// </summary>
        public PaymentAccountsPayableLines(IPayment parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override PaymentAccountsPayableLine New()
        {
            var line = new PaymentAccountsPayableLine();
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
