using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 销售步骤集合
    /// </summary>
    public class CaseStages : BusinessObjectListBase<ICase, CaseStage>, ICaseStages
    {
        /// <summary>
        /// 销售步骤集合构造函数
        /// </summary>
        public CaseStages(ICase parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override CaseStage New()
        {
            var line = new CaseStage();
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
