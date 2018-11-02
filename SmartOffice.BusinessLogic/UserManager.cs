using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    public class UserManager : ObjectData<IUser>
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
                var diEntry = result.BusinessObjects.FirstOrDefault();
                if (diEntry == null) throw new Exception("用户名或密码错误，请重新输入");
                return diEntry;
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
        /// 保存创建的用户
        /// </summary>
        /// <param name="user"></param>
        /// <returns></returns>
        public WebApiResponse BusinessObjectSave(IUser user, int CurrentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                parser.BeginTransaction();
                try
                {
                    #region 获取最大值
                    if (user.Status == MagicBox.Core.BusinessObject.Status.emBusinessObjectStatus.New)
                    {
                        #region 检索
                        IBusinessObject bo;
                        var cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.FieldName = "ObjectCode";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = user.ObjectType;
                        var boSearchResult = parser.Search<IBusinessObject>(cri);
                        if (boSearchResult.ResultFlag)
                        {
                            bo = boSearchResult.BusinessObjects.FirstOrDefault();
                            user.UserId = bo.AutoKey;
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
                    var result = Save<IUser>(parser, user);
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                    return result;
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

    }
}
