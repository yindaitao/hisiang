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
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        public string GetNewCode()
        {
            var parser = new BusinessObjectParser();
            var result = parser.SearchCounter<IBusinessPartner>();
            result = result == 0 ? 0 : result;
            result++;
            var resourceId = "OA" + result.ToString("0000");
            return resourceId;
        }
        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetBusinessPartnerAccounts(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri.Conditions.Where(key => key.FieldName == "BPCode").Count() <= 0)
            {
                throw new Exception("请选择业务伙伴");
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<IBusinessPartnerLine>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return new WebApiResponse
            {
                RecordCount = result.BusinessObjects.Count,
                data = result.BusinessObjects
            };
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
            var parser = new BusinessObjectParser();
            CheckPnameInfo(entity, parser);
            return base.Save(entity, currentUserId);
        }

        private void CheckPnameInfo(BusinessPartner entity, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "BPName";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.BPName;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.CompanyId;
            var result = parser.Search<IBusinessPartner>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var BusinessPartner = result.BusinessObjects.FirstOrDefault();
            if (BusinessPartner != null&& BusinessPartner.BPCode!= entity.BPCode) throw new Exception("客户名称重复，请检查");
        }
    }
}
