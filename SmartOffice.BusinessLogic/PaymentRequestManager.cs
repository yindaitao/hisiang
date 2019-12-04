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
    public class PaymentRequestManager : DocumentData<PaymentRequest>
    {
        public PaymentRequestManager()
        {
            ApproveObjectEvent += PaymentRequestManager_ApproveObjectEvent;
        }

        private void PaymentRequestManager_ApproveObjectEvent(PaymentRequest entity, FlowEntity flowEntity)
        {
            try
            {

                flowEntity.BusinessObjectName = "PaymentRequest";
                flowEntity.BusinessObjectType = "PaymentRequestViewModel";
                flowEntity.BusienssObjectHtml = "Views/PaymentRequest/PaymentRequest.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;
                flowEntity.ref1 = entity.Amount.ToString();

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

        private string approveContent(PaymentRequest entity)
        {
            var approveCount = SmartOffice.Common.GetApprovalCountString(entity.ApprovalCount);
            var creator = UserManager.GetUser(entity.CreatorId).UserName;
            var PayTypeName = "";
            if (entity.PayType == Enumerator.emPayType.ToRequestUser) {
                PayTypeName = "转账给申请人";
            } else if (entity.PayType == Enumerator.emPayType.ToThirdUser)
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
            var content = $@"{approveCount}付款申请：{entity.DocEntry.ToString()};
付款日期：{entity.DocDate.ToString("yyyy-MM-dd")}
业务伙伴：{entity.BPName}
支付方式：{entity.PayType}  
需支付金额：{entity.Amount.ToString()}
备注：{entity.Remarks}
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
        public WebApiResponse ApproveingSave(PaymentRequest Entity, int currentUserId)
        {
            return ApproveingSave(Entity, currentUserId, approveContent);
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(PaymentRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            //if (string.IsNullOrEmpty(entity.InvCompanyId))
            //{
            //    throw new Exception("请选择所属公司");
            //}
            //if (string.IsNullOrEmpty(entity.InvOrganizationCode))
            //{
            //    throw new Exception("请选择所属部门");
            //}
            //if (entity.Amount < 0)
            //{
            //    throw new Exception("还款金额不能小于0，请检查");
            //}
            //#region 判断是否有借款，冲销金额是否大于借款金额
            //checkRePayment(parser, entity);
            //#endregion
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// 判断是否有借款，冲销金额是否大于借款金额
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="entity"></param>
        //private void checkRePayment(BusinessObjectParser parser, PaymentRequest entity)
        //{

        //    var borrowList = new List<SmartOffice.Common.RepaymentBorrow>();
        //    foreach (var line in entity.PaymentRequestDividingLines)
        //    {
        //        var rb = new SmartOffice.Common.RepaymentBorrow
        //        {
        //            borrowEntry = line.BaseEntry,
        //            Amount = line.Amount
        //        };
        //        var borrow = borrowList.Where(key => key.borrowEntry == line.BaseEntry).FirstOrDefault();
        //        if (borrow == null)
        //        {
        //            borrowList.Add(rb);
        //        }
        //        else
        //        {
        //            borrow.Amount += line.Amount;
        //        }
        //    }
        //    foreach (var line in borrowList)
        //    {
        //        var cri = new Criteria();
        //        var con = cri.Conditions.New();
        //        con.FieldName = "DocEntry";
        //        con.Operation = emOperateSymbol.EQUAL;
        //        con.ConditionValue = line.borrowEntry;
        //        var result = parser.Search<IBorrow>(cri);
        //        if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
        //        var borrow = result.BusinessObjects.FirstOrDefault();
        //        if (borrow == null) throw new Exception("借款单不存在，请检查");
        //        if (borrow.OpenAmount <= line.Amount)
        //        {
        //            throw new Exception("您冲销的金额，已大于您的借款金额，请检查");
        //        }
        //    }
        //}

    }
}
