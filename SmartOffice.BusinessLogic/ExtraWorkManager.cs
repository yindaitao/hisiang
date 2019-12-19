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
    /// 加班
    /// </summary>
    public class ExtraWorkManager:DocumentData<ExtraWork>
    {
        public ExtraWorkManager()
        {
            ApproveObjectEvent += ExtraWorkManager_ApproveObjectEvent;
        }

        private void ExtraWorkManager_ApproveObjectEvent(ExtraWork entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "ExtraWork";
                flowEntity.BusinessObjectType = "ExtraWorkViewModel";
                flowEntity.BusienssObjectHtml = "Views/ExtraWork/ExtraWork.html";

                var ExtraWorkType = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emExtraWorkType), entity.ExtraWorkType);
                var ExtraWorkHoursText = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emExtraWorkDate), entity.ExtraWorkHoursText);
                var content = $@"加班申请
单据编号：{entity.DocEntry}
加班类型：{ExtraWorkType}
开始时间：{entity.BeginDate.ToString("yyyy-MM-dd")} 结束时间{entity.EndDate.ToString("yyyy-MM-dd")}
加班时长：{entity.Hours} {ExtraWorkHoursText}
加班事由：{entity.Cause}
备注：{entity.Remarks}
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
        public WebApiResponse Save(ExtraWork entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            if (entity.BeginDate > entity.EndDate)
            {
                throw new Exception("开始时间不能大于结束时间，请检查");
            }
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }
    }
}
