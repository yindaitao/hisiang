using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 年假延期
    /// </summary>
    public class HolidayDelayManager : DocumentData<HolidayDelay>
    {
        public HolidayDelayManager()
        {
            ApproveObjectEvent += HolidayDelayManager_ApproveObjectEvent;
        }

        private void HolidayDelayManager_ApproveObjectEvent(IHolidayDelay diEntity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "HolidayDelay";
                flowEntity.BusinessObjectType = "HolidayDelayViewModel";
                flowEntity.BusienssObjectHtml = "Views/HolidayDelay/HolidayDelay.html";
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
        public WebApiResponse Save(HolidayDelay entity, int currentUserId)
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
