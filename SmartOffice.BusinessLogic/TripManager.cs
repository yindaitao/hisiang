using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 出差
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
                var name = "";
                foreach (var line in entity.TripCompanions) {
                    name = name+line.UserName+' ';
                }
                var content = $@"出差申请
单据编号：{entity.DocEntry}
行程及交通工具：{entity.BeginDateAndStartPlace}
出发时间：{entity.BeginDate.ToString("yyyy-MM-dd")}  到达时间：{entity.EndDate.ToString("yyyy-MM-dd")}
出差事由：{entity.Cause}
申请人：{entity.Creator}
同行人：{name}
所属公司：{entity.CompanyName}；所属部门：{entity.OrganizationName}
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
