using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务类型-过账规则集合
    /// </summary>
    public class FI_FinModel_Postings : BusinessObjectListBase<IFI_FinModel, FI_FinModel_Posting>, IFI_FinModel_Postings
    {
        /// <summary>
        /// 财务类型-过账规则集合构造函数
        /// </summary>
        public FI_FinModel_Postings(IFI_FinModel parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override FI_FinModel_Posting New()
        {
            var line = new FI_FinModel_Posting();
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
