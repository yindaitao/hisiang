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
    public class DepreclationManager : DocumentData<Depreclation>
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
        /// 单据保存
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(List<Depreclation> entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();

            foreach (var line in entity)
            {
                //创建一条记录，折旧表里
                var EntityNew = new Depreclation();
                EntityNew.CreatorId = currentUserId;
                EntityNew.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                EntityNew.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                EntityNew.CompanyId = "seajet";
                EntityNew.CreateDate = DateTime.Now;
                EntityNew.CreatorId = currentUserId;
                EntityNew.DepreciationAmount = line.DepreciationAmount;
                EntityNew.DepreclationDate = line.DepreclationDate;
                EntityNew.DocEntry = new DepreclationManager().GetMaxDocEntry();
                EntityNew.DocNum = EntityNew.DocEntry.ToString();
                EntityNew.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;
                EntityNew.InvCompanyId = line.InvCompanyId;
                EntityNew.InvOrganizationCode = line.InvOrganizationCode;
                EntityNew.ItemCode = line.ItemCode;
                EntityNew.ItemName = line.ItemName;
                EntityNew.ObjectType = "Depreclation";
                EntityNew.UIStatus = Enumerator.emUIStatus.New;
                var result = parser.Save<Depreclation>(EntityNew);
                if (!result.ResultFlag)
                {
                    throw new Exception("单据保存失败,信息:" + result.ResultMessage.ToString());
                }
            }
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

    }
}
