using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 组织机构树
    /// </summary>
    public class OrganizationUser
    {
        public OrganizationUser()
        {
            _children = new List<OrganizationUser>();
        }
        public string code { get; set; }
        public string name { get; set; }
        public string type { get; set; }
        public string parent { get; set; }
        public string remark { get; set; }
        public Enumerator.emYesOrNo Activated { get; set; }

        private IList<OrganizationUser> _children;
        public IList<OrganizationUser> children { get { return _children; } }
    }

    public class OrganizationTreeList
    {
        public string code { get; set; }
        public string name { get; set; }
        public string type { get; set; }
        public string parent { get; set; }
        public string remark { get; set; }
        public Enumerator.emYesOrNo Activated { get; set; }

        public IList<OrganizationTreeList> children { get; set; }
    }

}
