using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅报销冲销应付款明细集合
    /// </summary>
    public class BusinessTravelAccountsPayableLines : BusinessObjectListBase<IBusinessTravel, BusinessTravelAccountsPayableLine>, IBusinessTravelAccountsPayableLines
    {
        /// <summary>
        /// 差旅报销冲销应付款明细集合构造函数
        /// </summary>
        public BusinessTravelAccountsPayableLines(IBusinessTravel parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override BusinessTravelAccountsPayableLine New()
        {
            var line = new BusinessTravelAccountsPayableLine();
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
