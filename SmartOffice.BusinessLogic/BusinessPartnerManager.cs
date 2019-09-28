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
    /// 业务伙伴
    /// </summary>
    public class BusinessPartnerManager : MasterData<BusinessPartner>
    {
        public BusinessPartnerManager()
        {
            ApproveObjectEvent += BusinessPartnerManager_ApproveObjectEvent;
        }

        private void BusinessPartnerManager_ApproveObjectEvent(BusinessPartner diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "BusinessPartner";
                approveNote.BusinessObjectType = "BusinessPartnerViewModel";
                approveNote.BusienssObjectHtml = "Views/BusinessPartner/BusinessPartner.html";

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
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
            }
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(BusinessPartner entity, int currentUserId)
        {
            if (entity.UIStatus == Enumerator.emUIStatus.Delete)
            {
                if (entity.Used == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    throw new Exception("此业务伙伴已使用，不允许删除");
                }
            }
            return base.Save(entity, currentUserId);
        }

    }
}
