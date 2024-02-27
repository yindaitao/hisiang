using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 折旧运行明细集合
    /// </summary>
    public class FixedAssetDepreclationLines : BusinessObjectListBase<IFixedAssets, FixedAssetDepreclationLine>, IFixedAssetDepreclationLines
    {
        /// <summary>
        /// 折旧运行明细集合构造函数
        /// </summary>
        public FixedAssetDepreclationLines(IFixedAssets parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override FixedAssetDepreclationLine New()
        {
            var line = new FixedAssetDepreclationLine();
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
				
                ralation.Add("AssetCode", "AssetCode");
				
                return ralation;
            }
        }
    }
}
