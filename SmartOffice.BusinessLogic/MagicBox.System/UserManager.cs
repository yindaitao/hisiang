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
            cri.PageIndex=1;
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
        public static IUser GetUser(string OpenId,bool isMP)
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
                    return new WebApiResponse { data= Entity ,RecordCount=1};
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
