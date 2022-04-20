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
    /// 项目管理
    /// </summary>
    public class ProjectManager : MasterData<IProject>
    {
        ///// <summary>
        ///// 保存
        ///// </summary>
        ///// <param name="EntityList"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse Save(IList<Project> EntityList, int currentUserId)
        //{
        //    var parser = new BusinessObjectParser();
        //    try
        //    {
        //        var companyId = UserManager.GetUser(currentUserId, parser).CompanyId;
        //        parser.BeginTransaction();
        //        foreach (var entity in EntityList)
        //        {
        //            entity.CompanyId = companyId;
        //            var result = Save(entity, currentUserId, parser);
        //            if (result.RecordCount <= 0) throw new Exception(result.data.ToString());
        //        }
        //        parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
        //        return new WebApiResponse
        //        {
        //            RecordCount = EntityList.Count,
        //            data = EntityList
        //        };
        //    }
        //    catch (Exception ex)
        //    {
        //        parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
        //        throw ex;
        //    }

        //}
    }
}
