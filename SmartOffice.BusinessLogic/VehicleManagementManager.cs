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
    /// 车辆管理
    /// </summary>
    public class VehicleManagementManager : MasterData<IVehicleManagement>
    {

        /// <summary>
        /// 集合保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<VehicleManagement> EntityList, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                foreach (var entity in EntityList)
                {
                    if (entity.UIStatus == Enumerator.emUIStatus.Delete)
                    {
                        if (entity.Used == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                        {
                            throw new Exception("此数据已使用，不允许删除");
                        }
                    }
                    var result = Save(entity, currentUserId, parser);
                    if (result.RecordCount <= 0) throw new Exception(result.data.ToString());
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
