using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 关注内容集合
    /// </summary>
    public class SalesSolutionContents : BusinessObjectListBase<ISalesSolutionStage, SalesSolutionContent>, ISalesSolutionContents
    {
        /// <summary>
        /// 关注内容集合构造函数
        /// </summary>
        public SalesSolutionContents(ISalesSolutionStage parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override SalesSolutionContent New()
        {
            var line = new SalesSolutionContent();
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
				
                ralation.Add("LineNum", "ParentLineNum");
				
                return ralation;
            }
        }
    }
}
