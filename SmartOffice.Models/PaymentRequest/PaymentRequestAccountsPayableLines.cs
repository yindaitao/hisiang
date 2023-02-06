using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲应付款明细集合
    /// </summary>
    public class PaymentRequestAccountsPayableLines : BusinessObjectListBase<IPaymentRequest, PaymentRequestAccountsPayableLine>, IPaymentRequestAccountsPayableLines
    {
        /// <summary>
        /// 普通报销冲应付款明细集合构造函数
        /// </summary>
        public PaymentRequestAccountsPayableLines(IPaymentRequest parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override PaymentRequestAccountsPayableLine New()
        {
            var line = new PaymentRequestAccountsPayableLine();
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
