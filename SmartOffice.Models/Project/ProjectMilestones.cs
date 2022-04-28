using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目里程碑集合
    /// </summary>
    public class ProjectMilestones : BusinessObjectListBase<IProject, ProjectMilestone>, IProjectMilestones
    {
        /// <summary>
        /// 项目里程碑集合构造函数
        /// </summary>
        public ProjectMilestones(IProject parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ProjectMilestone New()
        {
            var line = new ProjectMilestone();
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
				
                ralation.Add("CompanyId", "CompanyId");
				
                ralation.Add("PrjCode", "PrjCode");
				
                return ralation;
            }
        }
    }
}
