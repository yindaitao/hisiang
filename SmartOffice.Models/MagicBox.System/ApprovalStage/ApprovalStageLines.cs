using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批阶段-行集合
    /// </summary>
    public class ApprovalStageLines : BusinessObjectListBase<IApprovalStage, ApprovalStageLine>, IApprovalStageLines
    {
        /// <summary>
        /// 审批阶段-行集合构造函数
        /// </summary>
        public ApprovalStageLines(IApprovalStage parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ApprovalStageLine New()
        {
            var line = new ApprovalStageLine();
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
