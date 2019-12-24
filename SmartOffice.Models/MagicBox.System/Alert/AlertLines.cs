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
    public class AlertLines : BusinessObjectListBase<IAlert, AlertLine>, IAlertLines
    {
        /// <summary>
        /// 审批阶段-行集合构造函数
        /// </summary>
        public AlertLines(IAlert parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override AlertLine New()
        {
            var line = new AlertLine();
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
