using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 公司开户银行明细表集合
    /// </summary>
    public class BusinessPartnerLines : BusinessObjectListBase<IBusinessPartner, BusinessPartnerLine>, IBusinessPartnerLines
    {
        /// <summary>
        /// 公司开户银行明细表集合构造函数
        /// </summary>
        public BusinessPartnerLines(IBusinessPartner parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override BusinessPartnerLine New()
        {
            var line = new BusinessPartnerLine();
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
