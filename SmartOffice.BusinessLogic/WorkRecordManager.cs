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
    /// 外出/出差
    /// </summary>
    public class WorkRecordManager : DocumentData<WorkRecord>
    {
        public WorkRecordManager()
        {
            ApproveObjectEvent += WorkRecordManager_ApproveObjectEvent;
        }

        private void WorkRecordManager_ApproveObjectEvent(IWorkRecord diEntity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "ExtraWork";
                flowEntity.BusinessObjectType = "ExtraWorkViewModel";
                flowEntity.BusienssObjectHtml = "Views/ExtraWork/ExtraWork.html";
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
        public WebApiResponse Save(WorkRecord entity, int currentUserId)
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
