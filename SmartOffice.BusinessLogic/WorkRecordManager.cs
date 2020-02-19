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
    /// 出勤记录（工作记录）
    /// </summary>
    public class WorkRecordManager : DocumentData<WorkRecord>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<WorkRecord> EntityList, int currentUserId)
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
        /// 验证是否有请求数据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ValidateIsHaveGooutTripRequest(int currentUserId)
        {
            string strSql = "exec P_ValidateIsHaveGooutTripRequest " + currentUserId;
            var parser = new BusinessObjectParser();
            var tab = parser.ExecuteDataTable(strSql);
            if (tab == null || tab.Rows.Count <= 0)
            {
                throw new Exception("验证时出现异常,Table为null");
            }
            return new WebApiResponse() { RecordCount = tab.Rows.Count, data = tab.Rows[0][0].ToString() };
        }
    }
}
