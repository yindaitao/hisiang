using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 部门基础权限-菜单集合
    /// </summary>
    public class DepBaseAuthorizationMenus : BusinessObjectListBase<IDepBaseAuthorization, DepBaseAuthorizationMenu>, IDepBaseAuthorizationMenus
    {
        /// <summary>
        /// 部门基础权限-菜单集合构造函数
        /// </summary>
        public DepBaseAuthorizationMenus(IDepBaseAuthorization parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override DepBaseAuthorizationMenu New()
        {
            var line = new DepBaseAuthorizationMenu();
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
