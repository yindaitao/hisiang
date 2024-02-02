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
using System.Data;
using SmartOffice.Models.Models;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 采购申请
    /// </summary>
    public class PurchaseOrderManager : DocumentData<PurchaseOrder>
    {

        public PurchaseOrderManager()
        {
            ApproveObjectEvent += PurchaseOrderManager_ApproveObjectEvent;
        }

        private void PurchaseOrderManager_ApproveObjectEvent(PurchaseOrder entity, FlowEntity flowEntity)
        {
            try
            {

                flowEntity.BusinessObjectName = "PurchaseOrder";
                flowEntity.BusinessObjectType = "PurchaseOrderViewModel";
                flowEntity.BusienssObjectHtml = "Views/PurchaseOrder/PurchaseOrder.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;
                flowEntity.ref1 = entity.Amount.ToString();
                flowEntity.CostTypeName = entity.CostTypeName;
                flowEntity.Amount = entity.Amount.ToString();
                var bp = MagicBoxSystemUtilities.GetBusinessObject<IBusinessPartner>(new BusinessObjectParser(), "BPCode", entity.BPCode);
                if (bp != null)
                {
                    flowEntity.ref3 = bp.BPName;
                }

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        private string approveContent(PurchaseOrder entity)
        {
            //审核内容
            var approveCount = SmartOffice.Common.GetApprovalCountString(entity.ApprovalCount);
            var creator = UserManager.GetUser(entity.CreatorId).UserName;

            var content = $@"{approveCount}采购申请：{entity.DocEntry.ToString()};
付款日期：{entity.DocDate.ToString("yyyy-MM-dd")}
需支付金额：{entity.Amount.ToString()}
备注：{entity.Remarks} - {entity.OtherTip}
申请人：{creator}
所属公司：{entity.InvCompanyName}；所属部门：{entity.InvOrganizationName}
提交日期：{entity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss.fff")}";
            return content;
        }

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ApproveingSave(PurchaseOrder Entity, int currentUserId)
        {
            var amount = Entity.Amount.ToString();
            return base.ApproveingSave(Entity, currentUserId, approveContent, null, amount);
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(PurchaseOrder entity, int currentUserId)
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
