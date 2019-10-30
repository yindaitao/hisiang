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
    /// <summary>
    /// 角色
    /// </summary>
    public class RoleManager : MasterData<IRole>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<Role> EntityList, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var companyId = UserManager.GetUser(currentUserId, parser).CompanyId;
                //开启事务
                parser.BeginTransaction();
                foreach (var item in EntityList)
                {
                    item.CompanyId = companyId;
                    var result = Save(item, currentUserId, parser);
                    if (result.RecordCount <= 0)
                    {
                        throw new Exception(result.data.ToString());
                    }
                }
                //结束事务
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = EntityList.Count,
                    data = EntityList
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

        //public WebApiResponse Delete(string Entity,int currentUserId)
        //{
        //    var parser = new BusinessObjectParser();
        //    try
        //    {

        //    }
        //    catch (Exception ex)
        //    {
        //        parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
        //        throw ex;
        //    }
        //}
    }
}
