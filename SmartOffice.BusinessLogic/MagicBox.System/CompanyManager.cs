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
                parser.BeginTransaction();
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
                var response = base.Save(entity, currentUserId, parser);
                parser.EndTransaction(Database.TransactionOptions.Commit);
                return response;
            }
            catch (Exception ex)
            {
                parser.EndTransaction(Database.TransactionOptions.Rollback);
                throw ex;
            }
        }
    }
}
