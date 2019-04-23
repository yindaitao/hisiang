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
    public class BusinesstravelRequestLines : BusinessObjectListBase<IBusinesstravelRequest, BusinesstravelRequestLine>, IBusinesstravelRequestLines
    {
        /// <summary>
        /// 差旅费申请明细集合构造函数
        /// </summary>
        public BusinesstravelRequestLines(IBusinesstravelRequest parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override BusinesstravelRequestLine New()
        {
            var line = new BusinesstravelRequestLine();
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
