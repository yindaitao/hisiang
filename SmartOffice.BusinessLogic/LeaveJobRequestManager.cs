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
    /// 离职
    /// </summary>
    public class LeaveJobRequestManager : DocumentData<LeaveJobRequest>
    {
        public LeaveJobRequestManager()
        {
            ApproveObjectEvent += LeaveJobRequestManager_ApproveObjectEvent;
        }

        private void LeaveJobRequestManager_ApproveObjectEvent(LeaveJobRequest entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "LeaveJobRequest";
                flowEntity.BusinessObjectType = "LeaveJobRequestViewModel";
                flowEntity.BusienssObjectHtml = "Views/LeaveJobRequest/LeaveJobRequest.html";

//                var LeaveJobRequestType = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emLeaveJobRequestType), entity.LeaveJobRequestType);

//                var content = $@"离职申请
//单据编号：{entity.DocEntry}
//离职类型：{LeaveJobRequestType}
//开始时间：{entity.BeginDate.ToString("yyyy-MM-dd")} 结束时间{entity.EndDate.ToString("yyyy-MM-dd")}
//离职时长：{entity.Hours}小时
//离职事由：{entity.Cause}
//备注：{entity.Remarks}
//";

//                flowEntity.RequestContent = content;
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
        public WebApiResponse Save(LeaveJobRequest entity, int currentUserId)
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
