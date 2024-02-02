using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models.Models
{
    /// <summary>
    /// 资产图片存储集合
    /// </summary>
    public class FixedAssetImageLines : BusinessObjectListBase<IFixedAssets, FixedAssetImageLine>, IFixedAssetImageLines
    {
        /// <summary>
        /// 资产图片存储集合构造函数
        /// </summary>
        public FixedAssetImageLines(IFixedAssets parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override FixedAssetImageLine New()
        {
            var line = new FixedAssetImageLine();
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
