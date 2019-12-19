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
    public class GooutManager : DocumentData<Goout>
    {
        public GooutManager()
        {
            ApproveObjectEvent += GooutManager_ApproveObjectEvent;
        }

        private void GooutManager_ApproveObjectEvent(Goout entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "Goout";
                flowEntity.BusinessObjectType = "GooutViewModel";
                flowEntity.BusienssObjectHtml = "Views/Goout/Goout.html";

                var GooutType = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emGooutType), entity.GooutType);
                var GooutHoursText = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emLeaveDate), entity.GooutHoursText);
                var content = $@"{GooutType}申请
单据编号：{entity.DocEntry}
单据类型：{GooutType}
开始时间：{entity.BeginDate.ToString("yyyy-MM-dd HH:mm:ss")} 
结束时间：{entity.EndDate.ToString("yyyy-MM-dd HH:mm:ss")}
{GooutType}时长：{entity.Hours}{GooutHoursText}
{GooutType}事由：{entity.Cause}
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
        public WebApiResponse Save(Goout entity, int currentUserId)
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
