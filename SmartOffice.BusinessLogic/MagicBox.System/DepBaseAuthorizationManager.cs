using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;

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
    }
}
