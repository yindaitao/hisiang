using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目成员集合
    /// </summary>
    public class ProjectTeams : BusinessObjectListBase<IProject, ProjectTeam>, IProjectTeams
    {
        /// <summary>
        /// 项目成员集合构造函数
        /// </summary>
        public ProjectTeams(IProject parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override ProjectTeam New()
        {
            var line = new ProjectTeam();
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
