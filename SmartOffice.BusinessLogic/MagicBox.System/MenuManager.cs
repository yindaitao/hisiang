using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Models;
using System.Data;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 菜单
    /// </summary>
    public class MenuManager : MasterData<IMenu>
    {

        /// <summary>
        /// 获取当前用户可使用的菜单功能
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="ParentMenuId"></param>
        /// <returns></returns>
        public WebApiResponse GetMenu(int CurrentUserId, string ParentMenuId)
        {
            IList<IMenu> AuthMenus = null;
            #region 菜单
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Activated";
            con.ConditionValue = "Y";
            con.Operation = emOperateSymbol.EQUAL;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "Parent";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = ParentMenuId;
            var sort = cri.Sorts.New();
            sort.FieldName = "VisOrder";
            sort.type = SortType.Ascending;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IMenu>(cri);
            if (result.ResultFlag == false)
                throw new Exception(result.ResultMessage);
            AuthMenus = result.BusinessObjects;
            if (AuthMenus.Count <= 0)//目录没有下级菜单
            {
                var EmptyMenu = new List<IMenu>();
                return new WebApiResponse
                {
                    RecordCount = EmptyMenu.Count,
                    data = EmptyMenu
                };
            }
            #endregion
            var oUser = UserManager.GetUser(CurrentUserId);
            if (oUser.UserType != MagicBoxEnumerator.emUserType.Manager)
            {
                #region 不是超级用户
                #region 获取用户的菜单权限
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "UserId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = CurrentUserId;
                con.Relationship = Relationship.AND;
                foreach (var menu in result.BusinessObjects)
                {
                    #region 拼装查询条件
                    con = cri.Conditions.New();
                    if (result.BusinessObjects.FirstOrDefault() == menu)
                    {
                        con.BracketOpenNum = 1;
                    }
                    con.FieldName = "AuthCode";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = menu.Code;
                    if (result.BusinessObjects.LastOrDefault() != menu)
                    {
                        con.Relationship = Relationship.OR;
                    }
                    else
                    {
                        con.BracketCloseNum = 1;
                    }
                    #endregion
                }
                var resultAuth = parser.Search<IAuthorization>(cri);
                if (resultAuth.ResultFlag == false) throw new Exception(resultAuth.ResultMessage);
                #endregion
                if (resultAuth.BusinessObjects.Count <= 0)
                {
                    return new WebApiResponse
                    {
                        RecordCount = 0,
                        data = new List<string>()
                    };
                }
                #region 按报表检查菜单模块
                cri = new Criteria();
                foreach (var line in AuthMenus)
                {
                    if (line.MenuDataType != MagicBoxEnumerator.emMenuDataType.Report) continue;

                    con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = line.MenuDataCode;
                    con.Relationship = Relationship.OR;
                }
                var fristCon = cri.Conditions.FirstOrDefault();
                if (fristCon != null)
                {
                    fristCon.BracketOpenNum = 1;
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null)
                    {
                        lastCon.BracketCloseNum = 1;
                        lastCon.Relationship = Relationship.AND;
                    }
                    con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = oUser.CompanyId;
                    con.Relationship = Relationship.AND;
                }
                if (cri.Conditions.Count > 0)
                {
                    var resultReport = parser.Search<IReport>(cri);
                    if (resultReport.ResultFlag == false) throw new Exception(resultReport.ResultMessage);
                    for (var i = 0; i < AuthMenus.Count; i++)
                    {
                        var am = AuthMenus[i];
                        if (am.MenuDataType != MagicBoxEnumerator.emMenuDataType.Report) continue;
                        var aum = resultReport.BusinessObjects.Where(key => key.DocEntry.ToString() == am.MenuDataCode).FirstOrDefault();
                        if (aum == null)
                        {
                            AuthMenus.Remove(am);
                            i -= 1;
                        }
                    }
                }
                #endregion
                #region 按权限模块检查菜单权限
                for (var i = 0; i < AuthMenus.Count; i++)
                {
                    var am = AuthMenus[i];
                    var aum = resultAuth.BusinessObjects.Where(key => key.AuthorizationCode == am.Code).FirstOrDefault();
                    if (aum == null)
                    {
                        AuthMenus.Remove(am);
                        i -= 1;
                    }
                }
                #endregion
                #endregion
            }
            return new WebApiResponse
            {
                RecordCount = AuthMenus.Count,
                data = AuthMenus
            };
        }

        /// <summary>
        /// 获取树形菜单
        /// </summary>
        /// <param name="menuTree"></param>
        /// <param name="parent"></param>
        /// <returns></returns>
        public IList<TreeMenu> GetTreeMenu(IList<TreeMenu> menuTree = null, string parent = "-1", IConditions cons = null)
        {
            IList<TreeMenu> treeList = null;
            if (menuTree == null)
                treeList = new List<TreeMenu>();
            else
                treeList = menuTree;
            var menuList = GetMenus(parent, cons);
            foreach (var menu in menuList)
            {
                var treeMenu = new TreeMenu
                {
                    VisOrder = menu.VisOrder,
                    Code = menu.Code,
                    Name = menu.Name,
                    Parent = menu.Parent,
                    MenuType = menu.MenuType,
                    MenuDataType = menu.MenuDataType,
                    MenuDataCode = menu.MenuDataCode,
                    Icon = menu.Icon,
                    Remarks = menu.Remarks,
                    Version = menu.Version
                };
                GetTreeMenu(treeMenu.children, menu.Code, cons);
                treeList.Add(treeMenu);
            }

            return treeList;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="Keyvalue">部门OrgCode</param>
        /// <param name="parent"></param>
        /// <returns></returns>
        public IList<TreeModule> GetAllMenuTree(int CurrentUserId, string parent = "-1")
        {
            var user = UserManager.GetUser(CurrentUserId);
            string strSql = "exec Sys_GetMenuTree '" + parent + "','" + user.CompanyId + "','" + CurrentUserId + "'";
            var parser = new BusinessObjectParser();
            var tab = parser.ExecuteDataTable(strSql);
            if (tab == null || tab.Rows.Count <= 0)
            {
                return new List<TreeModule>();
            }
            var list = new List<TreeModule>();
            foreach (DataRow item in tab.Rows)
            {
                var entity = new TreeModule();
                entity.id = item["id"].ToString();
                entity.name = item["name"].ToString();
                entity.icon = "";// item["Icon"].ToString();
                entity.pId = item["pId"].ToString();
                entity.MenuType = item["MenuType"].ToString();
                entity.MenuDataType = item["MenuDataType"].ToString();
                entity.checked1 = item["ischeck"].ToString() == "Yes" ? true : false;
                entity.open = true;
                list.Add(entity);
            }
            return list;
        }

        /// <summary>
        /// 获取下级菜单
        /// </summary>
        /// <param name="parent"></param>
        /// <returns></returns>
        public IList<IMenu> GetMenus(string parent = "-1", IConditions cons = null)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();

            if (parent == "-1")
            {
                con.BracketOpenNum = 1;
                con.FieldName = "Parent";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = parent;
                con.Relationship = Relationship.OR;
                con = cri.Conditions.New();
                con.FieldName = "Parent";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "-2";
                con.BracketCloseNum = 1;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Activated";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
            }
            else
            {
                con.FieldName = "Parent";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = parent;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Activated";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
            }
            if (cons != null)
            {
                con.Relationship = Relationship.AND;
                foreach (var item in cons)
                {
                    con = cri.Conditions.New();
                    con.BracketOpenNum = item.BracketOpenNum;
                    con.FieldName = item.FieldName;
                    con.Operation = item.Operation;
                    con.ConditionValue = item.ConditionValue;
                    con.Relationship = item.Relationship;
                    con.BracketCloseNum = item.BracketCloseNum;
                }

            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<IMenu>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return result.BusinessObjects;
        }

        public class TreeMenu : Menu
        {
            public TreeMenu()
            {
                _children = new List<TreeMenu>();
            }
            private IList<TreeMenu> _children;
            public IList<TreeMenu> children { get { return _children; } }
        }

        public class TreeModule
        {
            public string id { get; set; }
            public string name { get; set; }
            public string icon { get; set; }
            public string pId { get; set; }
            public string MenuType { get; set; }
            public string MenuDataType { get; set; }
            public bool checked1 { get; set; }
            public bool open { get; set; }
        }

        public WebApiResponse UpdateMenu(Menu menu, int CurrentUserId)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Code";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = menu.Code;
            var parser = new BusinessObjectParser();
            var result = parser.Search<Menu>(cri);
            Menu entity = result.BusinessObjects[0];
            entity.Activated = menu.Activated;
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var res = this.Save(entity, CurrentUserId);
            return res;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="menu"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(Menu menu, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            var res = parser.Save<IMenu>(menu);
            if (!res.ResultFlag)
            {
                throw new Exception("异常:" + res.ResultMessage.ToString());
            }
            return new WebApiResponse() { RecordCount = 1, data = menu };
        }
    }
}
