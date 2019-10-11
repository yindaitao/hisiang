using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅费报销分摊指定明细集合
    /// </summary>
    public class BusinessTravelRequestDividingLines : BusinessObjectListBase<IBusinessTravelRequest, BusinessTravelRequestDividingLine>, IBusinessTravelRequestDividingLines
    {
        /// <summary>
        /// 差旅费报销分摊指定明细集合构造函数
        /// </summary>
        public BusinessTravelRequestDividingLines(IBusinessTravelRequest parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override BusinessTravelRequestDividingLine New()
        {
            var line = new BusinessTravelRequestDividingLine();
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
