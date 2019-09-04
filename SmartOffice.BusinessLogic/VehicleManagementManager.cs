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
        /// 获取当前组织下的数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = UserManager.GetUser(currentUserId).CompanyId;
            con.Relationship = Relationship.AND;
            var response = Search(cri);
            return response;
        }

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
