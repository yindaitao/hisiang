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
    /// 假期剩余量
    /// </summary>
    public class RemainSalaryHolidayLogManager : MasterData<IRemainSalaryHolidayLog>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<RemainSalaryHolidayLog> EntityList, int currentUserId)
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

        /// <summary>
        /// 意见生成所有假期剩余记录
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse MakeEveryOneData(MakeEveryOneDataEntity entity, int currentUserId)
        {
            try
            {
                var Employee = EmployeeManager.GetEmployee(currentUserId);
                string strSql = "exec P_MakeEveryOneRemainSalaryHolidayLog '" + entity.Year + "'," + Employee.UserId + ",'" + Employee.CompanyId + "'";
                var parser = new BusinessObjectParser();
                var tab = parser.ExecuteDataTable(strSql);
                if (tab == null || tab.Rows.Count <= 0)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }
                return new WebApiResponse() { RecordCount = 1, data = tab.Rows[0]["MessageInfo"].ToString() };
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }
        }

    }
    public class MakeEveryOneDataEntity
    {
        public string Year { get; set; }
    }
}
