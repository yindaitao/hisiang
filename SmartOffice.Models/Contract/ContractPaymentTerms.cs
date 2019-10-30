using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 合同付款条款集合
    /// </summary>
    public class ContractPaymentTerms : BusinessObjectListBase<IContract, ContractPaymentTerm>, IContractPaymentTerms
    {
        /// <summary>
        /// 合同付款条款集合构造函数
        /// </summary>
        public ContractPaymentTerms(IContract parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ContractPaymentTerm New()
        {
            var line = new ContractPaymentTerm();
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
