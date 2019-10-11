using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    public class BusinessTravelRequestManager : DocumentData<BusinessTravelRequest>
    {
        public BusinessTravelRequestManager()
        {
            ApproveObjectEvent += BusinessTravelRequestManager_ApproveObjectEvent;
        }

        private void BusinessTravelRequestManager_ApproveObjectEvent(BusinessTravelRequest diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "BusinessTravelRequest";
                approveNote.BusinessObjectType = "BusinessTravelRequestViewModel";
                approveNote.BusienssObjectHtml = "Views/BusinessTravelRequest/BusinessTravelRequest.html";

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
        public WebApiResponse Save(BusinessTravelRequest entity, int currentUserId)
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
