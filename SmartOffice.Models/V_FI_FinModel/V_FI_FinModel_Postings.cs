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
    public class V_FI_FinModel_Postings : BusinessObjectListBase<IV_FI_FinModel, V_FI_FinModel_Posting>, IV_FI_FinModel_Postings
    {
        /// <summary>
        /// 财务类型-过账规则集合构造函数
        /// </summary>
        public V_FI_FinModel_Postings(IV_FI_FinModel parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override V_FI_FinModel_Posting New()
        {
            var line = new V_FI_FinModel_Posting();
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
