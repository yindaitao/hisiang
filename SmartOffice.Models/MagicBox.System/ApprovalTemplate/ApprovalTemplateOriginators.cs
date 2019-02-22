using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批模板-创建者集合
    /// </summary>
    public class ApprovalTemplateOriginators : BusinessObjectListBase<IApprovalTemplate, ApprovalTemplateOriginator>, IApprovalTemplateOriginators
    {
        /// <summary>
        /// 审批模板-创建者集合构造函数
        /// </summary>
        public ApprovalTemplateOriginators(IApprovalTemplate parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ApprovalTemplateOriginator New()
        {
            var line = new ApprovalTemplateOriginator();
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
				
                ralation.Add("Code", "Code");
				
                return ralation;
            }
        }
    }
}
