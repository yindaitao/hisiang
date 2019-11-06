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
    public class TripManager : DocumentData<Trip>
    {
        public TripManager()
        {
            ApproveObjectEvent += TripManager_ApproveObjectEvent;
        }

        private void TripManager_ApproveObjectEvent(Trip entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "Trip";
                flowEntity.BusinessObjectType = "TripViewModel";
                flowEntity.BusienssObjectHtml = "Views/Trip/Trip.html";
      
                var content = $@"请假申请
单据编号：{entity.DocEntry}
开始时间：{entity.BeginDate.ToString("yyyy-MM-dd")} 结束时间{entity.EndDate.ToString("yyyy-MM-dd")}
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
        public WebApiResponse Save(Trip entity, int currentUserId)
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
