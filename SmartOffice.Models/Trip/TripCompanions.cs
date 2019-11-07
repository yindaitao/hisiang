using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 出差同行人集合
    /// </summary>
    public class TripCompanions : BusinessObjectListBase<ITrip, TripCompanion>, ITripCompanions
    {
        /// <summary>
        /// 出差同行人集合构造函数
        /// </summary>
        public TripCompanions(ITrip parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override TripCompanion New()
        {
            var line = new TripCompanion();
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
