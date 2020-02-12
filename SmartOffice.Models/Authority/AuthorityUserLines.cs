using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 数据权限用户集合
    /// </summary>
    public class AuthorityUserLines : BusinessObjectListBase<IAuthority, AuthorityUserLine>, IAuthorityUserLines
    {
        /// <summary>
        /// 数据权限用户集合构造函数
        /// </summary>
        public AuthorityUserLines(IAuthority parent)
            : base(parent)
        {

        }
        /// <summary>
        /// 创建对象
        /// </summary>
        public override AuthorityUserLine New()
        {
            var line = new AuthorityUserLine();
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
				
                ralation.Add("AuthCode", "AuthCode");
				
                return ralation;
            }
        }
    }
}
