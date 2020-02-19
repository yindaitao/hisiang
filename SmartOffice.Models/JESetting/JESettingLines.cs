using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 凭证模板行集合
    /// </summary>
    public class JESettingLines : BusinessObjectListBase<IJESetting, JESettingLine>, IJESettingLines
    {
        /// <summary>
        /// 凭证模板行集合构造函数
        /// </summary>
        public JESettingLines(IJESetting parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override JESettingLine New()
        {
            var line = new JESettingLine();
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
				
                ralation.Add("JECode", "JECode");
				
                return ralation;
            }
        }
    }
}
