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
    public class StaffContractManager : DocumentData<StaffContract>
    {
        public StaffContractManager()
        {
            ApproveObjectEvent += StaffContractManager_ApproveObjectEvent;
        }

        private void StaffContractManager_ApproveObjectEvent(IStaffContract diEntity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "StaffContract";
                flowEntity.BusinessObjectType = "StaffContractViewModel";
                flowEntity.BusienssObjectHtml = "Views/StaffContract/StaffContract.html";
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
        public WebApiResponse Save(StaffContract entity, int currentUserId)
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
