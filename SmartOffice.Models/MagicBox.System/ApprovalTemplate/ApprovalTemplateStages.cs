using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批模板-阶段集合
    /// </summary>
    public class ApprovalTemplateStages : BusinessObjectListBase<IApprovalTemplate, ApprovalTemplateStage>, IApprovalTemplateStages
    {
        /// <summary>
        /// 审批模板-阶段集合构造函数
        /// </summary>
        public ApprovalTemplateStages(IApprovalTemplate parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ApprovalTemplateStage New()
        {
            var line = new ApprovalTemplateStage();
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
