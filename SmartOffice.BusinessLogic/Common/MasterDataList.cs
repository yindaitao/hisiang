using MagicBox.BusinessLogic;
using MagicBox;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 主数据类型
    /// 可以接收保存集合对象
    /// </summary>
    /// <typeparam name="IDI"></typeparam>
    /// <typeparam name="DI"></typeparam>
    public abstract class MasterDataList<DI> : MasterData<DI>
        where DI : BusinessObjectBase
    {
        /// <summary>
        /// 
        /// </summary>
        /// <param name="Entities"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<DI> Entities, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                foreach (var Entity in Entities)
                {
                    var result =Save(parser, Entity);
                    if (result.RecordCount < 1)
                        throw new Exception(result.data.ToString());
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = Entities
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
