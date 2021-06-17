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
    /// 排班
    /// </summary>
    public class ScheduleManager : MasterData<Schedule>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(Schedule entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// 排版保存前验证冲突
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        public WebApiResponse ValidateConflictBeforeSaveSchedule(ScheduleLine entity, Schedule pEntity, int CurrentUserId)
        {
            var user = UserManager.GetUser(CurrentUserId);
            if (string.IsNullOrEmpty(pEntity.StartValidDate.ToString()))
            {
                throw new Exception("排班生效日期不能为NULL");
            }
            if (string.IsNullOrEmpty(pEntity.EndValidDate.ToString()))
            {
                throw new Exception("排班结束日期不能为NULL");
            }
            if (string.IsNullOrEmpty(entity.UserId.ToString()))
            {
                throw new Exception("排班使用人不能为NULL");
            }
            var parser = new BusinessObjectParser();
            string sqlStr = "exec P_ValidateConflictBeforeSaveSchedule '" + pEntity.StartValidDate + "','" + pEntity.EndValidDate + "','" + user.CompanyId + "'," + entity.UserId + ",'" + pEntity.ScheduleCode + "'";
            var tab = parser.ExecuteDataTable(sqlStr);
            if (tab == null || tab.Rows.Count <= 0)
            {
                throw new Exception("验证失败,数据异常,请联系管理员");
            }
            if (tab.Rows[0][0].ToString() == "Y")
            {
                throw new Exception(tab.Rows[0][1].ToString());
            }
            return new WebApiResponse() { RecordCount = 1, data = tab.Rows[0][1].ToString() };
        }
    }
}
