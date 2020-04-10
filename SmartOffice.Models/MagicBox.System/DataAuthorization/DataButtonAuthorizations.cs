using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 数据按钮权限集合
    /// </summary>
    public class DataButtonAuthorizations : BusinessObjectListBase<IDataAuthorization, DataButtonAuthorization>, IDataButtonAuthorizations
    {
        /// <summary>
        /// 数据按钮权限集合构造函数
        /// </summary>
        public DataButtonAuthorizations(IDataAuthorization parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override DataButtonAuthorization New()
        {
            var line = new DataButtonAuthorization();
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
				
                ralation.Add("UniqueId", "Code");
				
                return ralation;
            }
        }
    }
}
