using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using static MagicBox.BusinessLogic.AuthorizationManager;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 注册公司
    /// </summary>
    public class DepBaseAuthorizationManager : MasterData<IDepBaseAuthorization>
    {

        /// <summary>
        /// 
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(DepBaseAuthorization entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var user = UserManager.GetUser(currentUserId);
                var cri = new Criteria();
                cri.LoadChildren = emLoadChildren.Load;
                var con = cri.Conditions.New();
                con.FieldName = "OrgCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.OrgCode;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                var ret = parser.Search<DepBaseAuthorization>(cri);
                if (!ret.ResultFlag)
                {
                    throw new Exception("错误:" + ret.ResultMessage.ToString());
                }
                var _Entity = ret.BusinessObjects.FirstOrDefault();
                if (_Entity != null && !string.IsNullOrEmpty(_Entity.Code.ToString()))
                {
                    _Entity.UIStatus = MagicBoxEnumerator.emUIStatus.Delete;
                    foreach (var item in _Entity.DepBaseAuthorizationMenus)
                    {
                        item.UIStatus = MagicBoxEnumerator.emUIStatus.Delete;
                    }
                    var retDel = parser.Save<DepBaseAuthorization>(_Entity);
                    if (!retDel.ResultFlag)
                    {
                        throw new Exception("删除错误:" + retDel.ResultMessage.ToString());
                    }
                }

                /*子表数据大于0表示需要添加默认权限*/
                if (entity.DepBaseAuthorizationMenus.Count() > 0)
                {
                    var retSave = parser.Save<DepBaseAuthorization>(entity);
                    if (!retSave.ResultFlag)
                    {
                        throw new Exception("添加错误:" + retSave.ResultMessage.ToString());
                    }
                }
                return new WebApiResponse() { RecordCount = 1, data = "操作成功" };
            }
            catch (Exception ex)
            {
                throw ex;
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
            var con = cri.Conditions.New();
            con.BracketOpenNum = 1;
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.IS_NULL;
            con.Relationship = Relationship.OR;
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = companyId;
            con.BracketCloseNum = 1;
            var treeMenuList = manager.GetTreeMenu(null, "-1", cri.Conditions);
            var treeList = GetUserMenuAuth(treeMenuList, null, UserId);
            return treeList;
        }

        /// <summary>
        /// 获取用户菜单权限
        /// </summary>
        /// <param name="treeMenuList"></param>
        /// <param name="userAuthorization"></param>
        /// <param name="UserId"></param>
        /// <returns></returns>
        private IList<UserAuthorization> GetUserMenuAuth(IList<MenuManager.TreeMenu> treeMenuList, UserAuthorization userAuthorization = null, int? OrgId = null)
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
                con.FieldName = "Code";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = OrgId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "MenuCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = treeMenu.Code;
                var parser = new BusinessObjectParser();
                var result = parser.Search<IDepBaseAuthorizationMenu>(cri);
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
                    if (OrgId == 1)
                    {
                        userAuth.isVisible = Core.Data.Enumerator.emYesOrNo.Yes;
                    }
                    #endregion
                    GetUserMenuAuth(treeMenu.children, userAuth, OrgId);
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
                        //isVisible = auth.isVisible,
                        //isNew = auth.isNew,
                        //isDelete = auth.isDelete,
                        //isModify = auth.isModify,
                        //isSearch = auth.isSearch,
                        //isPrint = auth.isPrint,
                        //isExport = auth.isExport,
                        //isImport = auth.isImport,
                        Icon = treeMenu.Icon,
                        Remarks = treeMenu.Remarks
                    };
                    GetUserMenuAuth(treeMenu.children, userAuth, OrgId);
                    list.Add(userAuth);
                    #endregion
                }
            }
            return list;
        }

    }
}
