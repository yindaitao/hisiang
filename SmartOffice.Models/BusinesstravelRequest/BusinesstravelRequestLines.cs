using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅费申请明细集合
    /// </summary>
    public class BusinessTravelRequestLines : BusinessObjectListBase<IBusinessTravelRequest, BusinessTravelRequestLine>, IBusinessTravelRequestLines
    {
        /// <summary>
        /// 差旅费申请明细集合构造函数
        /// </summary>
        public BusinessTravelRequestLines(IBusinessTravelRequest parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override BusinessTravelRequestLine New()
        {
            var line = new BusinessTravelRequestLine();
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
