using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 支付方式明细集合
    /// </summary>
    public class AccountingCompanyPaymentTypeLines : BusinessObjectListBase<IAccountingCompany, AccountingCompanyPaymentTypeLine>, IAccountingCompanyPaymentTypeLines
    {
        /// <summary>
        /// 支付方式明细集合构造函数
        /// </summary>
        public AccountingCompanyPaymentTypeLines(IAccountingCompany parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override AccountingCompanyPaymentTypeLine New()
        {
            var line = new AccountingCompanyPaymentTypeLine();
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
				
                ralation.Add("ACCode", "ACCode");
				
                return ralation;
            }
        }
    }
}
