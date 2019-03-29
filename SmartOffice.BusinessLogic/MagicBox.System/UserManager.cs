using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.BusinessLogic;
using MagicBox.Models;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 用户账户
    /// </summary>
    public class UserManager : MasterData<IUser>
    {
        /// <summary>
        /// 登陆用户判断
        /// </summary>
        /// <param name="UserCode"></param>
        /// <param name="Password"></param>
        /// <returns></returns>
        public IUser Login(string UserCode, string Password)
        {
            try
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "UserCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = UserCode;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Password";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Password;
                var parser = new BusinessObjectParser();
                var result = parser.Search<IUser>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                var Entry = result.BusinessObjects.FirstOrDefault();
                if (Entry == null) throw new Exception("用户名或密码错误，请重新输入");
                //var uiUser = Adapter.DIModeltoUIModel<UIUser, IUser>(diEntry, DIToUI);
                return Entry;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 获取当前用户
        /// </summary>
        /// <param name="userId"></param>
        /// <param name="iParser"></param>
        /// <returns></returns>
        public static IUser GetCurrentUser(int userId, BusinessObjectParser iParser = null)
        {
            var cri = new Criteria();
            cri.PageIndex = 1;
            cri.RowsPerPage = 1;
            var con = cri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = userId;
            BusinessObjectParser parser = null;
            if (iParser == null)
                parser = new BusinessObjectParser();
            else
                parser = iParser;
            var result = parser.Search<IUser>(cri);
            if (result.ResultFlag)
            {
                return result.BusinessObjects.FirstOrDefault();
            }
            else
                throw new Exception(result.ResultMessage);
        }

        public new WebApiResponse DeleteUserArray(string usercodes, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "UserId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = currentUserId;
                parser = new BusinessObjectParser();
                var UserhResults = parser.Search<IUser>(cri);
                if (UserhResults.ResultFlag == false) throw new Exception(UserhResults.ResultMessage);
                if (UserhResults.BusinessObjects.FirstOrDefault().SuperUser == Core.Data.Enumerator.emYesOrNo.No)
                {
                    return new WebApiResponse
                    {
                        RecordCount = 0,
                        data = "无权限！"
                    };
                }
                var cri_searchUserEntity = new Criteria();
                if (string.IsNullOrEmpty(usercodes))
                {
                    throw new Exception("usercodes is null");
                }
                string[] strArray = null;
                if (usercodes.Contains(","))
                {
                    strArray = usercodes.Split(',');
                }
                if (!usercodes.Contains(","))
                {
                    strArray = new string[1];
                    strArray[0] = usercodes;
                }
                foreach (string item in strArray)
                {
                    var cond = cri_searchUserEntity.Conditions.New();
                    cond.FieldName = "UserCode";
                    cond.Operation = emOperateSymbol.EQUAL;
                    cond.ConditionValue = item;
                    cond.Relationship = Relationship.OR;
                }
                //cri_searchUserEntity.QueryString = "SELECT * FROM User WHERE UserCode IN ('" + usercodes.Replace(",", "','") + "')";
                var _ListUserEntity = parser.Search<User>(cri_searchUserEntity);
                if (_ListUserEntity.ResultFlag == false) throw new Exception(_ListUserEntity.ResultMessage);
                //var parser = new BusinessObjectParser();
                try
                {
                    parser.BeginTransaction();
                    foreach (var Entity in _ListUserEntity.BusinessObjects)
                    {
                        Entity.UIStatus = MagicBoxEnumerator.emUIStatus.Delete;
                        var result = Save(parser, Entity);
                        if (result.RecordCount < 1)
                            throw new Exception(result.data.ToString());
                    }
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                    return new WebApiResponse
                    {
                        RecordCount = strArray.Length,
                        data = _ListUserEntity.BusinessObjects
                    };
                }
                catch (Exception ex)
                {
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                    throw ex;
                }
                /*var cri_O = new Criteria();
                var con_O = cri.Conditions.New();
                con.FieldName = "Code";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Code;
                parser = new BusinessObjectParser();
                var OrganizationResults = parser.Search<Organization>(cri);
                var OrganizationObj = OrganizationResults.BusinessObjects.FirstOrDefault();
                OrganizationObj.UIStatus = MagicBoxEnumerator.emUIStatus.Delete;
                var result = Save(parser, OrganizationObj);
                return result;*/
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 根据微信公众号ID获取用户信息
        /// </summary>
        /// <param name="OpenId"></param>
        /// <returns></returns>
        public static IUser GetUser(string OpenId)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "WechatOpenID";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = OpenId;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IUser>(cri);
            if (result.ResultFlag)
            {
                return result.BusinessObjects.FirstOrDefault();
            }
            else
                throw new Exception(result.ResultMessage);
        }
        /// <summary>
        /// 根据微信小程序OpenID获取用户信息
        /// </summary>
        /// <param name="OpenId"></param>
        /// <returns></returns>
        public static IUser GetUser(string OpenId, bool isMP)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "WechatOpenID_MP";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = OpenId;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IUser>(cri);
            if (result.ResultFlag)
            {
                return result.BusinessObjects.FirstOrDefault();
            }
            else
                throw new Exception(result.ResultMessage);
        }
        /// <summary>
        /// 获取当前用户
        /// </summary>
        /// <param name="userId"></param>
        /// <param name="iParser"></param>
        /// <returns></returns>
        public static IUser GetUser(int userId, BusinessObjectParser iParser = null)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = userId;
            BusinessObjectParser parser = null;
            if (iParser == null)
                parser = new BusinessObjectParser();
            else
                parser = iParser;
            var result = parser.Search<IUser>(cri);
            if (result.ResultFlag)
            {
                return result.BusinessObjects.FirstOrDefault();
            }
            else
                throw new Exception(result.ResultMessage);
        }
        /// <summary>
        /// 绑定微信号
        /// </summary>
        /// <param name="userId"></param>
        /// <param name="openId"></param>
        public void WeChatBinding(int userId, string openId)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = userId;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IUser>(cri);
            if (result.ResultFlag)
            {
                var user = result.BusinessObjects.FirstOrDefault();
                if (user != null)
                {
                    user.WechatOpenID = openId;
                    parser.Save<IUser>(user);
                }
            }
        }
        /// <summary>
        /// 取消关注时删除微信号
        /// </summary>
        /// <param name="userId"></param>
        /// <param name="openId"></param>
        public void WeChatUnBinding(string WeChatID)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "WechatOpenID";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = WeChatID;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IUser>(cri);
            if (result.ResultFlag)
            {
                var user = result.BusinessObjects.FirstOrDefault();
                if (user != null)
                {
                    user.WechatOpenID = "";
                    parser.Save<IUser>(user);
                }
            }
        }
        //public static Tuple<IUser,IEmployee> GetCurrentUserAll(int userId)
        //{
        //    var cri = new Criteria();
        //    cri.PageIndex = 1;
        //    cri.RowsPerPage = 1;
        //    var con = cri.Conditions.New();
        //    con.FieldName = "UserId";
        //    con.Operation = emOperateSymbol.EQUAL;
        //    con.ConditionValue = userId;
        //    BusinessObjectParser parser = new BusinessObjectParser();

        //    var result = parser.Search<IUser>(cri);
        //    cri.Conditions[0].FieldName = "UserCode";

        //    var result1 = parser.Search<IEmployee>(cri);
        //    if (result.ResultFlag&& result1.ResultFlag)
        //    {
        //        return new Tuple<IUser, IEmployee>(result.BusinessObjects.FirstOrDefault(), result1.BusinessObjects.FirstOrDefault());
        //        //return result.BusinessObjects.FirstOrDefault();
        //    }
        //    else
        //        throw new Exception(result.ResultMessage);
        //}


        /// <summary>
        /// 保存创建的用户
        /// </summary>
        /// <param name="uiUser"></param>
        /// <returns></returns>
        public WebApiResponse BusinessObjectSave(IUser Entity, int CurrentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                parser.BeginTransaction();
                try
                {
                    //IUser diUser = Adapter.Model< User>(parser, uiUser, CurrentUserId);
                    #region 获取最大值
                    if (Entity.Status == emBusinessObjectStatus.New)
                    {
                        #region 检索
                        IBusinessObject bo;
                        var cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.FieldName = "ObjectCode";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = Entity.ObjectType;
                        var boSearchResult = parser.Search<IBusinessObject>(cri);
                        if (boSearchResult.ResultFlag)
                        {
                            bo = boSearchResult.BusinessObjects.FirstOrDefault();
                            Entity.UserId = bo.AutoKey;
                        }
                        else
                        {
                            throw new Exception("获取BusinessObject AutoKey时错误" + boSearchResult.ResultMessage);
                        }
                        #endregion
                        #region 保存
                        bo.AutoKey += 1;
                        var boSaveResult = parser.Save<IBusinessObject>(bo);
                        if (boSaveResult.ResultFlag == false)
                        {
                            throw new Exception("保存BusinessObject时错误" + boSaveResult.ResultMessage);
                        }
                        #endregion
                    }
                    #endregion
                    var result = parser.Save<IUser>(Entity);
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                    return new WebApiResponse { data = Entity, RecordCount = 1 };
                }
                catch (Exception ex)
                {
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                    throw ex;
                }
            }
            catch (Exception ex)
            {
                throw (ex);
            }
        }

        /// <summary>
        /// 获取用户的分支
        /// </summary>
        /// <param name="userId"></param>
        public object GetUserBranch(int userId)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = userId;

            var parser = new BusinessObjectParser();

            var result = parser.Search<IUser>(cri);
            if (result.ResultFlag == false)
            {
                throw new Exception(result.ResultMessage);
            }

            var user = result.BusinessObjects.FirstOrDefault();
            var organization = GetBranch(user.OrganizationCode);
            return new
            {
                userId = user.UserId,
                userCode = user.UserCode,
                userName = user.UserName,
                BranchId = organization.Code,
                BranchName = organization.Name
            };
        }

        private IOrganization GetBranch(string code)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Code";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = code;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IOrganization>(cri);
            if (result.ResultFlag == false)
                throw new Exception(result.ResultMessage);
            var organization = result.BusinessObjects.FirstOrDefault();
            if (organization.OrganizationType != MagicBoxEnumerator.emOrganizationType.Branch)
            {
                return GetBranch(organization.ParentCode);
            }
            else
            {
                return organization;
            }
        }
    }
}
