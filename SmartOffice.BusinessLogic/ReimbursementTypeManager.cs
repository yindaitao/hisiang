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
    /// 报销类型
    /// </summary>
    public class ReimbursementTypeManager : MasterData<IReimbursementType>
    {
        public WebApiResponse Save(IList<ReimbursementType> EntityList, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                foreach (var EntitiyLists in EntityList)
                {
                    var result = parser.Save<IReimbursementType>(EntitiyLists);
                    if (!result.ResultFlag) throw new Exception(result.ResultMessage.ToString());
                }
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
    }
}
