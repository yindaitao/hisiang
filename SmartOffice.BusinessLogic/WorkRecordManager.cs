using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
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
        public WorkRecordManager()
        {
            ApproveObjectEvent += WorkRecordManager_ApproveObjectEvent;
        }

        private void WorkRecordManager_ApproveObjectEvent(WorkRecord entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "WorkRecord";
                flowEntity.BusinessObjectType = "WorkRecordViewModel";
                flowEntity.BusienssObjectHtml = "Views/WorkRecord/WorkRecord.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;


            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        private string approveContent(WorkRecord entity)
        {
            var content = string.Empty;
            var approveCount = SmartOffice.Common.GetApprovalCountString(entity.ApprovalCount);
            var creator = UserManager.GetUser(entity.CreatorId).UserName;
            var IsWorkFromHouse = "";
            if (entity.IsWorkFromHouse == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
            {
                IsWorkFromHouse = "是";
            }
            else {
                IsWorkFromHouse = "否";
            }
            //审核内容
            content = $@"外勤审批       外勤人员：{creator}                                        
                                        外勤单号：{entity.DocEntry.ToString()};
                                        外出时间：{entity.CheckDatetime.ToString("yyyy-MM-dd HH:mm:ss.fff")}
                                        是否居家：{IsWorkFromHouse}
                                        外出地点：{entity.RecordAddress.ToString()}
                                        外勤原因：{entity.RecordRemarks}
                                        提交日期：{entity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss.fff")}
                                        ";
            return content;
        }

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
            try
            {
                if (Entity.IsGooutWRecord == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    Entity.Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    Entity.ApproveStatus = MagicBox.Core.Data.Enumerator.emApproveStatus.Pending;
                }
                else
                {
                    Entity.Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                }
                SaveInApprove(parser, Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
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
