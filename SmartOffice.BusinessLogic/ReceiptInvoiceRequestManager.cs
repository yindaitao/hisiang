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

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 收款开票申请
    /// </summary>
    public class ReceiptInvoiceRequestManager : DocumentData<ReceiptInvoiceRequest>
    {
        public ReceiptInvoiceRequestManager()
        {
            ApproveObjectEvent += ReceiptInvoiceRequestManager_ApproveObjectEvent;
        }

        private void ReceiptInvoiceRequestManager_ApproveObjectEvent(ReceiptInvoiceRequest entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "ReceiptInvoiceRequest";
                flowEntity.BusinessObjectType = "ReceiptInvoiceRequestViewModel";
                flowEntity.BusienssObjectHtml = "Views/ReceiptInvoiceRequest/ReceiptInvoiceRequest.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;

                flowEntity.ref1 = entity.OpenAmount.ToString();

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        private string approveContent(ReceiptInvoiceRequest entity)
        {
            var isFirstMoney = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emInvoiceTP), entity.isFirstMoney);
           
            #region wechat message template
            var approveCount = SmartOffice.Common.GetApprovalCountString(entity.ApprovalCount);
            var creator = UserManager.GetUser(entity.CreatorId).UserName;
            #region 金额处理
            var amountString = string.Empty;
            var costtype = MagicBoxSystemUtilities.GetBusinessObject<ICostType>(new BusinessObjectParser(), "Code", entity.CostTypeCode);
            if (costtype.Type == Enumerator.emCostType.BackupCash)
            {
                amountString = $"金额：{entity.ReimbursementAmount.ToString()}";
            }
            else
            {
                amountString = $"报销金额：{entity.ReimbursementAmount.ToString()}";
                amountString += entity.WriteOffAmount > 0 ? $";冲销金额：{entity.WriteOffAmount.ToString()}" : "";
                amountString += entity.Amount > 0 ? $";需支付金额：{entity.Amount.ToString()}" : "";
            }
            #endregion
            //审核内容
            var content = $@"{approveCount}收款开票申请：{entity.DocEntry.ToString()};
开票类型：{isFirstMoney}
备注：{entity.Remarks}
申请人：{creator}
所属公司：{entity.InvCompanyName}；所属部门：{entity.InvOrganizationName}
提交日期：{entity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss.fff")}
";
            #endregion

            return content;
        }

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ApproveingSave(ReceiptInvoiceRequest Entity, int currentUserId)
        {
            checkEntityInfo(new BusinessObjectParser(), Entity);
            return ApproveingSave(Entity, currentUserId, approveContent);
        }

        /// <summary>
        /// 添加单据
        /// 进审批流
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(ReceiptInvoiceRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            checkEntityInfo(parser, entity);
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// /检查单据信息
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="entity"></param>
        private void checkEntityInfo(BusinessObjectParser parser, ReceiptInvoiceRequest entity)
        {

            if (string.IsNullOrEmpty(entity.InvCompanyId))
            {
                throw new Exception("请选择所属公司");
            }
            if (string.IsNullOrEmpty(entity.InvOrganizationCode))
            {
                throw new Exception("请选择所属部门");
            }

        }

    }
}
