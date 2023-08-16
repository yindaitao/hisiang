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
    /// 付款申请单
    /// </summary>
    public class PePrePaymentRequestManager : DocumentData<PePrePaymentRequest>
    {
        public PePrePaymentRequestManager()
        {
            ApproveObjectEvent += PePrePaymentRequestManager_ApproveObjectEvent;
        }

        private void PePrePaymentRequestManager_ApproveObjectEvent(PePrePaymentRequest entity, FlowEntity flowEntity)
        {
            try
            {

                flowEntity.BusinessObjectName = "PePrePaymentRequest";
                flowEntity.BusinessObjectType = "PePrePaymentRequestViewModel";
                flowEntity.BusienssObjectHtml = "Views/PePrePaymentRequest/PePrePaymentRequest.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;
                flowEntity.ref1 = entity.Amount.ToString();

                //flowEntity.DocDate = entity.DocDate.ToString("yyyy-MM-dd HH:mm:ss");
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

        private string approveContent(PePrePaymentRequest entity)
        {
            var approveCount = SmartOffice.Common.GetApprovalCountString(entity.ApprovalCount);
            var creator = UserManager.GetUser(entity.CreatorId).UserName;
            var PayTypeName = "";
            if (entity.PayType == Enumerator.emPayType.ToRequestUser)
            {
                PayTypeName = "转账给申请人";
            }
            else if (entity.PayType == Enumerator.emPayType.ToThirdUser)
            {
                PayTypeName = "转账给第三人(需备注)";
            }
            else if (entity.PayType == Enumerator.emPayType.BankToUser)
            {
                PayTypeName = "银行转账(需备注)";
            }
            else if (entity.PayType == Enumerator.emPayType.MoneyToUser)
            {
                PayTypeName = "现金支付";
            }
            else if (entity.PayType == Enumerator.emPayType.Repayment)
            {
                PayTypeName = "冲借款";
            }
            else if (entity.PayType == Enumerator.emPayType.ToUserByInvonice)
            {
                PayTypeName = "按发票汇款";
            }
            else if (entity.PayType == Enumerator.emPayType.ToBank)
            {
                PayTypeName = "银行托收";
            }
            else if (entity.PayType == Enumerator.emPayType.RequestCheque)
            {
                PayTypeName = "申请支票";
            }
            else if (entity.PayType == Enumerator.emPayType.OtherMoneyPay)
            {
                PayTypeName = "其他现金支付";
            }
            else if (entity.PayType == Enumerator.emPayType.OtherBankPay)
            {
                PayTypeName = "其他银行汇款";
            }
            else if (entity.PayType == Enumerator.emPayType.NoPayment)
            {
                PayTypeName = "无需支付";
            }
            //审核内容
            var content = $@"{approveCount}预付款申请：{entity.DocEntry.ToString()};
付款日期：{entity.DocDate.ToString("yyyy-MM-dd")}
收款公司：{entity.BPName}
费用类型：{entity.CostTypeName}
支付方式：{PayTypeName}  
需支付金额：{entity.Amount.ToString()}
备注：{entity.Remarks}  {entity.OtherTip}
申请人：{creator}
记账公司：{entity.InvCompanyName}；所属部门：{entity.InvOrganizationName}
提交日期：{entity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss.fff")}
";
            return content;
        }

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ApproveingSave(PePrePaymentRequest Entity, int currentUserId)
        {
            var amount = Entity.Amount.ToString();
            return ApproveingSave(Entity, currentUserId, approveContent,amount,null);
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(PePrePaymentRequest entity, int currentUserId)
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
