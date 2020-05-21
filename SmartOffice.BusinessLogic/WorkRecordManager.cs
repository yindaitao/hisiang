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
        /// 保存打卡记录，如是外出申请直接保存外出申请单
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveWithGooutRequest(WorkRecord Entity, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            parser.BeginTransaction();
            try
            {
                var ret = parser.Save<WorkRecord>(Entity);
                if (!ret.ResultFlag)
                {
                    throw new Exception(ret.ResultMessage.ToString());
                }
                if (Entity.IsGooutWRecord == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    var user = EmployeeManager.GetEmployee(CurrentUserId);
                    var manager = new GooutManager();
                    var gtEntity = new Goout();
                    gtEntity.DocEntry = manager.GetMaxDocEntry();
                    gtEntity.DocNum = gtEntity.DocEntry.ToString();
                    gtEntity.UIStatus = Enumerator.emUIStatus.New;
                    gtEntity.Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    gtEntity.BeginDate = Entity.CheckDatetime;
                    gtEntity.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    gtEntity.Cause = Entity.RecordRemarks;
                    gtEntity.Version = 1;
                    gtEntity.Hours = Entity.Hours == null ? 0 : Convert.ToDecimal(Entity.Hours.Value);
                    gtEntity.GooutType = Enumerator.emGooutType.Goout;
                    gtEntity.GooutHoursText = Enumerator.emGooutDate.Hour;
                    gtEntity.EndDate = Convert.ToDateTime(Entity.CheckDatetime.ToString()).AddHours(Entity.Hours == null ? 0.0 : Convert.ToDouble(Entity.Hours.Value));
                    gtEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;
                    gtEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    gtEntity.CompanyId = Entity.CompanyId;
                    gtEntity.CreatorId = Entity.CreatorId;
                    gtEntity.Creator = user.EmployeeName;
                    gtEntity.InvCompanyId = user.InvCompanyId;
                    gtEntity.OrganizationCode = user.OrganizationCode;
                    gtEntity.CreateDate = DateTime.Now;
                    gtEntity.Attachment = Entity.RecordPicPath;
                    var ret1 = manager.Save(gtEntity, CurrentUserId);
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception(ex.Message.ToString());
            }
            return new WebApiResponse() { RecordCount = 1, data = Entity };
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
