using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Log;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 借款申请单
    /// </summary>
    public class DepleteDetailsManager : DocumentData<DepleteDetails>
    {
        public DepleteDetailsManager()
        {
            ApproveObjectEvent += DepleteDetailsManager_ApproveObjectEvent;
        }

        private void DepleteDetailsManager_ApproveObjectEvent(IDepleteDetails diEntity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "DepleteDetails";
                flowEntity.BusinessObjectType = "DepleteDetailsViewModel";
                flowEntity.BusienssObjectHtml = "Views/DepleteDetails/DepleteDetails.html";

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
        public WebApiResponse Save(DepleteDetails entity, int currentUserId)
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
