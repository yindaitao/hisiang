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
    public class CompanyManager : MasterData<ICompany>
    {

        /// <summary>
        /// 
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(Company entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var res = new WebApiResponse();
                parser.BeginTransaction();
                if (entity.UIStatus == MagicBoxEnumerator.emUIStatus.New)
                {
                    #region 添加一条组织机构
                    var org = new Organization();
                    org.CompanyId = entity.CompanyId;
                    org.CompanyName = entity.CompanyName;
                    org.Code = entity.CompanyId;
                    org.Name = entity.CompanyName;
                    org.OrganizationType = MagicBoxEnumerator.emOrganizationType.Branch;
                    org.CreatorId = -1;
                    org.CreateDate = DateTime.Now;
                    var resultSave = parser.Save<IOrganization>(org);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    #endregion
                    res = base.Save(entity, currentUserId, parser);
                }
                else
                {
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.CompanyId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "Code";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.CompanyId;
                    var result = parser.Search<IOrganization>(cri);
                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                    var org = result.BusinessObjects.FirstOrDefault();
                    org.Name = entity.CompanyName;
                    var resultSave = parser.Save<IOrganization>(org);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    res = base.Save(entity, currentUserId, parser);
                }
                parser.EndTransaction(Database.TransactionOptions.Commit);
                return res;
            }
            catch (Exception ex)
            {
                parser.EndTransaction(Database.TransactionOptions.Rollback);
                throw ex;
            }
        }
    }
}
