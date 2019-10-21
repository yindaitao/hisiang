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

        private void LeaveManager_ApproveObjectEvent(ILeave diEntity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "Leave";
                flowEntity.BusinessObjectType = "LeaveViewModel";
                flowEntity.BusienssObjectHtml = "Views/Leave/Leave.html";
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
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }
    }
}
