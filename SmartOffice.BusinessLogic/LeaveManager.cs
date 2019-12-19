using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 请假
    /// </summary>
    public class LeaveManager : DocumentData<Leave>
    {
        public LeaveManager()
        {
            ApproveObjectEvent += LeaveManager_ApproveObjectEvent;
        }

        private void LeaveManager_ApproveObjectEvent(Leave entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "Leave";
                flowEntity.BusinessObjectType = "LeaveViewModel";
                flowEntity.BusienssObjectHtml = "Views/Leave/Leave.html";

                var LeaveHoursText = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emLeaveDate), entity.LeaveHoursText);
                
                var content = $@"请假申请
单据编号：{entity.DocEntry}
请假类型：{entity.HolidayTypeName}
开始时间：{entity.BeginDate.ToString("yyyy-MM-dd HH:mm:ss")} 
结束时间：{entity.EndDate.ToString("yyyy-MM-dd HH:mm:ss")}
请假时长：{entity.LeaveHours}{LeaveHoursText}
请假事由：{entity.Cause}
";


                flowEntity.RequestContent = content;
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(Leave entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            if (entity.BeginDate > entity.EndDate) {
                throw new Exception("开始时间不能大于结束时间，请检查");
            }
            //var HolidayTypeManager = new HolidayTypeManager();
            //var GetCurrentMonthGooutAndTrip = HolidayTypeManager.GetCurrentMonthGooutAndTripList(currentUserId);
            
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }
    }
}
