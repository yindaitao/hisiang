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
    /// 折旧运行
    /// </summary>
    public class DepreclationManager : MasterData<Depreclation>
    {
        public DepreclationManager()
        {
            ApproveObjectEvent += DepreclationManager_ApproveObjectEvent;
        }

        private void DepreclationManager_ApproveObjectEvent(Depreclation diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "Depreclation";
                approveNote.BusinessObjectType = "DepreclationViewModel";
                approveNote.BusienssObjectHtml = "Views/Depreclation/Depreclation.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }



        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(Depreclation entity, int currentUserId)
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
