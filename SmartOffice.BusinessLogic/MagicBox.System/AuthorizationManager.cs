using MagicBox.Common.JSONConverter;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Models;
using System.Data;

namespace MagicBox.BusinessLogic
{
    public class AuthorizationManager
    {
        /// <summary>
        /// 获取权限记录
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            var cri = new Criteria();
            var SearchCriteria = Newtonsoft.Json.JsonConvert.DeserializeObject<UICriteria>(request.Parameter.ToString());
            //UI的检索条件转换成DI检索条件
            MagicBoxSystemUtilities.CreateCriteria(cri, SearchCriteria);
            var parser = new BusinessObjectParser();
            var result = parser.Search<IAuthorization>(cri);
            if (!result.ResultFlag) { throw new Exception("错误:" + result.ResultMessage); }
            return new WebApiResponse()
            {
                RecordCount = result.BusinessObjects.Count,
                data = result.BusinessObjects
            };
        }
        /// <summary>
        /// 获取树形组织机构
        /// </summary>
        /// <param name="OUList"></param>
        /// <param name="organization"></param>
        /// <returns></returns>
        public IList<OrganizationUser> GetTreeOrganizationUser(WebApiRequest request, int currentUserId, IList<OrganizationUser> OUList = null)
        {
            IList<OrganizationUser> OrganizationUserList = new List<OrganizationUser>(); ;
            if (OUList == null)
            {
                var ol = OrganizationManager.GetParentOrganization(currentUserId);
                foreach (var line in ol)
                {
                    var list = OrganizationManager.GetParent(currentUserId, line.Code);
                    foreach (var item in list)
                    {
                        OrganizationUserList.Add(item);
                    }
                }
            }
            else
            {
                OrganizationUserList = OUList;
            }
            foreach (var organizationUser in OrganizationUserList)
            {
                InsertUser(organizationUser);
                GetTreeOrganizationUser(request, currentUserId, organizationUser.children);
            }
            return OrganizationUserList;
        }

        /// <summary>
        /// 根据组织机构代码获取，此组织下的所有的用户数据
        /// </summary>
        /// <param name="OrganizationCode"></param>
        /// <returns></returns>
        private IList<IUser> GetUser(string OrganizationCode)
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.GRATER_THAN;
            con.ConditionValue = 1;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "OrganizationCode";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = OrganizationCode;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "Activated";
            con.ConditionValue = "Y";
            con.Operation = emOperateSymbol.EQUAL;

            var result = parser.Search<IUser>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return result.BusinessObjects;
        }

        /// <summary>
        /// 在组织上添加用户 
        /// </summary>
        /// <param name="ou"></param>
        private void InsertUser(OrganizationUser ou)
        {
            var userList = GetUser(ou.code);
            foreach (var user in userList)
            {
                ou.children.Add(new OrganizationUser
                {
                    code = user.UserId.ToString(),
                    name = user.UserName,
                    parent = ou.code,
                    type = "User",
                });
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IList<UserAuthorization> GetTreeUserAuthorization(string companyId, int? UserId)
        {
            var manager = new MenuManager();
            var cri = new Criteria();
            if (companyId == "All")
            {
                //var con = cri.Conditions.New();
                ////con.BracketOpenNum = 1;
                ////con.FieldName = "CompanyId";
                ////con.Operation = emOperateSymbol.IS_NULL;
                ////con.Relationship = Relationship.OR;
                ////con = cri.Conditions.New();
                //con.FieldName = "CompanyId";
                //con.Operation = emOperateSymbol.EQUAL;
                //con.ConditionValue = companyId;
                ////con.BracketCloseNum = 1;
            }
            else
            {
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = companyId;
            }
            var treeMenuList = manager.GetTreeMenu(null, "-1", cri.Conditions);
            var treeList = GetUserMenuAuth(treeMenuList, null, UserId);
            return treeList;
        }

        /// <summary>
        /// 获取移动端菜单权限
        /// </summary>
        /// <returns></returns>
        public IList<UserAuthorization> GetUserAuthorization_Mobile(int? UserId)
        {
            var manager = new MenuManager();
            var treeMenuList = manager.GetTreeMenu(null, "-2");
            var treeList = GetUserMenuAuth(treeMenuList, null, UserId);
            return treeList;
        }

        /// <summary>
        /// 获取移动端菜单权限
        /// </summary>
        /// <returns></returns>
        public WebApiResponse GetMyAuthorization_Mobile(int UserId)
        {
            string strsql = "exec P_GetMyAuthorizationTreeMenuList '-2'," + UserId + "";
            var parser = new BusinessObjectParser();
            var tab = parser.ExecuteDataTable(strsql);
            if (tab == null || tab.Rows.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = "" };
            }
            List<Menu> list = new List<Menu>();
            foreach (DataRow item in tab.Rows)
            {
                Menu entity = new Menu();
                entity.Code = item["Code"].ToString();
                entity.Icon = item["Icon"].ToString();
                entity.Remarks = item["Remarks"].ToString();
                entity.Name = item["Name"].ToString();
                list.Add(entity);
            }
            return new WebApiResponse() { RecordCount = list.Count, data = list };
        }

        /// <summary>
        /// 获取用户菜单权限
        /// </summary>
        /// <param name="treeMenuList"></param>
        /// <param name="userAuthorization"></param>
        /// <param name="UserId"></param>
        /// <returns></returns>
        private IList<UserAuthorization> GetUserMenuAuth(IList<MenuManager.TreeMenu> treeMenuList, UserAuthorization userAuthorization = null, int? UserId = null)
        {
            IList<UserAuthorization> list = null;
            if (userAuthorization == null)
                list = new List<UserAuthorization>();
            else
                list = userAuthorization.children;
            foreach (var treeMenu in treeMenuList)
            {
                #region 
                //检索条件
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "UserId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = UserId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "AuthCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = treeMenu.Code;
                var parser = new BusinessObjectParser();
                var result = parser.Search<IAuthorization>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                var auth = result.BusinessObjects.FirstOrDefault();
                #endregion
                if (auth == null)
                {
                    #region new
                    var userAuth = new UserAuthorization
                    {
                        VisOrder = treeMenu.VisOrder,
                        Code = treeMenu.Code,
                        Name = treeMenu.Name,
                        Parent = treeMenu.Parent,
                        MenuType = treeMenu.MenuType,
                        MenuDataType = treeMenu.MenuDataType,
                        MenuDataCode = treeMenu.MenuDataCode,
                        isNew = Core.Data.Enumerator.emYesOrNo.No,
                        isDelete = Core.Data.Enumerator.emYesOrNo.No,
                        isModify = Core.Data.Enumerator.emYesOrNo.No,
                        isSearch = Core.Data.Enumerator.emYesOrNo.No,
                        isPrint = Core.Data.Enumerator.emYesOrNo.No,
                        isExport = Core.Data.Enumerator.emYesOrNo.No,
                        isImport = Core.Data.Enumerator.emYesOrNo.No,
                        Icon = treeMenu.Icon,
                        Remarks = treeMenu.Remarks
                    };
                    #region 超级管理员权限
                    if (UserId == 1)
                    {
                        userAuth.isVisible = Core.Data.Enumerator.emYesOrNo.Yes;
                    }
                    #endregion
                    GetUserMenuAuth(treeMenu.children, userAuth, UserId);
                    list.Add(userAuth);
                    #endregion
                }
                else
                {
                    #region update
                    var userAuth = new UserAuthorization
                    {
                        VisOrder = treeMenu.VisOrder,
                        Code = treeMenu.Code,
                        Name = treeMenu.Name,
                        Parent = treeMenu.Parent,
                        MenuType = treeMenu.MenuType,
                        MenuDataType = treeMenu.MenuDataType,
                        MenuDataCode = treeMenu.MenuDataCode,
                        isVisible = auth.isVisible,
                        isNew = auth.isNew,
                        isDelete = auth.isDelete,
                        isModify = auth.isModify,
                        isSearch = auth.isSearch,
                        isPrint = auth.isPrint,
                        isExport = auth.isExport,
                        isImport = auth.isImport,
                        Icon = treeMenu.Icon,
                        Remarks = treeMenu.Remarks
                    };
                    GetUserMenuAuth(treeMenu.children, userAuth, UserId);
                    list.Add(userAuth);
                    #endregion
                }
            }
            return list;
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="request"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(auth request, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {

                parser.BeginTransaction();
                foreach (var user in request.userList)
                {
                    #region 删除原权限数据
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "UserId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.UserId;

                    var result = parser.Search<IAuthorization>(cri);
                    if (result.ResultFlag)
                    {
                        foreach (var item in result.BusinessObjects.ToList())
                        {
                            item.Delete();
                            var itemResult = parser.Save<IAuthorization>(item);
                            if (itemResult.ResultFlag == false)
                            {
                                throw (new Exception(itemResult.ResultMessage));
                            }
                        }
                    }
                    else
                    {
                        throw (new Exception(result.ResultMessage));
                    }
                    #endregion
                    #region 添加新的数据
                    Save(parser, request.userAuth, user.UserId, CurrentUserId);
                    #endregion
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = true
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(Database.TransactionOptions.Commit);
                throw ex;
            }
        }
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="userAuthList"></param>
        /// <param name="userId"></param>
        /// <param name="CurrentUserId"></param>
        public void Save(BusinessObjectParser parser, IList<UserAuthorization> userAuthList, int userId, int CurrentUserId)
        {
            foreach (var item in userAuthList)
            {
                if (item.isVisible == Core.Data.Enumerator.emYesOrNo.No) continue;
                var auth = new Authorization();
                auth.CreatorId = CurrentUserId;
                auth.Activated = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                auth.UniqueId = -1;
                auth.UserId = userId;
                auth.AuthorizationType = MagicBoxEnumerator.emAuthType.Menu;
                auth.AuthorizationCode = item.Code;
                auth.isVisible = item.isVisible;
                auth.isNew = item.isNew;
                auth.isDelete = item.isDelete;
                auth.isModify = item.isModify;
                auth.isSearch = item.isSearch;
                auth.isPrint = item.isPrint;
                auth.isExport = item.isExport;
                auth.isImport = item.isImport;
                var authResult = parser.Save<IAuthorization>(auth);
                if (authResult.ResultFlag == false) throw new Exception(authResult.ResultMessage);
                if (item.children.Count > 0)
                {
                    Save(parser, item.children, userId, CurrentUserId);
                }
            }
        }

        public class auth
        {
            public List<User> userList { get; set; }
            public List<UserAuthorization> userAuth { get; set; }
        }
        /// <summary>
        /// 用户权限树形结构
        /// </summary>
        public class UserAuthorization : Menu
        {
            #region
            /// <summary>
            /// 是否可见
            /// </summary>
            [JsonConverter(typeof(CustomEnumConverter))]
            public Enumerator.emYesOrNo isVisible { get; set; }

            /// <summary>
            /// 添加
            /// </summary>
            [JsonConverter(typeof(CustomEnumConverter))]
            public Enumerator.emYesOrNo isNew { get; set; }

            /// <summary>
            /// 删除
            /// </summary>
            [JsonConverter(typeof(CustomEnumConverter))]
            public Enumerator.emYesOrNo isDelete { get; set; }

            /// <summary>
            /// 修改
            /// </summary>
            [JsonConverter(typeof(CustomEnumConverter))]
            public Enumerator.emYesOrNo isModify { get; set; }

            /// <summary>
            /// 查找
            /// </summary>
            [JsonConverter(typeof(CustomEnumConverter))]
            public Enumerator.emYesOrNo isSearch { get; set; }

            /// <summary>
            /// 打印
            /// </summary>
            [JsonConverter(typeof(CustomEnumConverter))]
            public Enumerator.emYesOrNo isPrint { get; set; }

            /// <summary>
            /// 导出
            /// </summary>
            [JsonConverter(typeof(CustomEnumConverter))]
            public Enumerator.emYesOrNo isExport { get; set; }

            /// <summary>
            /// 导入
            /// </summary>
            [JsonConverter(typeof(CustomEnumConverter))]
            public Enumerator.emYesOrNo isImport { get; set; }
            #endregion

            public UserAuthorization()
            {
                _children = new List<UserAuthorization>();
            }

            private IList<UserAuthorization> _children;

            public IList<UserAuthorization> children { get { return _children; } }

            public string parent { set; get; }

        }
    }


}
