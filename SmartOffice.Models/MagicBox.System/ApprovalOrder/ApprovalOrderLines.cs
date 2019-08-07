using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批单据状态-审批步骤记录表集合
    /// </summary>
    public class ApprovalOrderLines : BusinessObjectListBase<IApprovalOrder, ApprovalOrderLine>, IApprovalOrderLines
    {
        /// <summary>
        /// 审批单据状态-审批步骤记录表集合构造函数
        /// </summary>
        public ApprovalOrderLines(IApprovalOrder parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ApprovalOrderLine New()
        {
            var line = new ApprovalOrderLine();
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
