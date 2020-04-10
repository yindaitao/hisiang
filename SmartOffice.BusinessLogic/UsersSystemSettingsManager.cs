using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 用户权限设置
    /// </summary>
    public class UsersSystemSettingsManager : MasterData<IUsersSystemSettings>
    {
        public WebApiResponse SaveEntity(UsersSystemSettings Entity, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var user = UserManager.GetUser(CurrentUserId);
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "Code";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Entity.Code;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "UserId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Entity.UserId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Activated";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                var ret = parser.Search<UsersSystemSettings>(cri);
                if (!ret.ResultFlag)
                {
                    throw new Exception("查询异常:" + ret.ResultMessage.ToString());
                }
                var _Entity = ret.BusinessObjects.FirstOrDefault();
                /*之前没有数据*/
                if (_Entity == null || string.IsNullOrEmpty(_Entity.Code))
                {
                    /*添加一条数据*/
                    if (Entity.Status == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                    {
                        Entity.CompanyId = user.CompanyId;
                        Entity.UIStatus = Enumerator.emUIStatus.New;
                        parser.Save<UsersSystemSettings>(Entity);
                    }
                    /*不做任何处理*/
                    if (Entity.Status == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
                    {

                    }
                }
                /*之前有数据*/
                else
                {
                    /*不做任何处理*/
                    if (Entity.Status == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                    {

                    }
                    /*删除之前的数据*/
                    if (Entity.Status == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
                    {
                        _Entity.UIStatus = Enumerator.emUIStatus.Delete;
                        parser.Save<UsersSystemSettings>(_Entity);
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }
            return new WebApiResponse() { RecordCount = 0, data = null };
        }
    }
}
