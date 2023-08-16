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

                flowEntity.DocDate = entity.DocDate.ToString("yyyy-MM-dd HH:mm:ss");
                flowEntity.CostTypeName = entity.CostTypeName;
                if (entity.PaymentRequestDetailLines.Count() > 0)
                {
                    flowEntity.ReimTypeName = entity.PaymentRequestDetailLines.FirstOrDefault().ReimbursementTypeName;
                }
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

        private string approveContent(PaymentRequest entity)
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
            var ReimbursementTypeNAME = "";
            if (entity.ReimbursementType == Enumerator.emReimbursementType.Person)
            {
                ReimbursementTypeNAME = "私人费用";
            }
            else if (entity.ReimbursementType == Enumerator.emReimbursementType.Share)
            {
                ReimbursementTypeNAME = "公司费用";
            }
            else if (entity.ReimbursementType == Enumerator.emReimbursementType.Other)
            {
                ReimbursementTypeNAME = "部门费用";
            }
            else if (entity.ReimbursementType == Enumerator.emReimbursementType.Internal)
            {
                ReimbursementTypeNAME = "内部往来费用";
            }
            else if (entity.ReimbursementType == Enumerator.emReimbursementType.Union)
            {
                ReimbursementTypeNAME = "工会会费";
            }
            var PersonName = "";
            if (!string.IsNullOrEmpty(entity.EmployeePersonId))
            {
                PersonName = " - " + entity.EmployeePersonName;
            }
            else
            {
                PersonName = "";
            }
            //审核内容
            var content = $@"{approveCount}付款申请：{entity.DocEntry.ToString()};
付款日期：{entity.DocDate.ToString("yyyy-MM-dd")}
收款公司：{entity.BPName}
费用类型：{entity.CostTypeName}
报销类型：{ReimbursementTypeNAME}  {PersonName}
支付方式：{PayTypeName}  
需支付金额：{entity.Amount.ToString()}
备注：{entity.Remarks} - {entity.OtherTip}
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
        public WebApiResponse Save(PaymentRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// 保存发票信息
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveInvoice(PaymentRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var invDic = new List<string>();
                foreach (var inv in entity.InvoiceNo.Split(','))
                {
                    var cripr = new Criteria();
                    var conpr = cripr.Conditions.New();
                    conpr.FieldName = "InvoiceNo";
                    conpr.Operation = emOperateSymbol.CONTAIN;
                    conpr.ConditionValue = inv;
                    var resultSearchPR = parser.Search<IPaymentRequest>(cripr);
                    if (resultSearchPR.ResultFlag == false) throw new Exception(resultSearchPR.ResultMessage);
                    var pr = resultSearchPR.BusinessObjects.FirstOrDefault();
                    if (pr != null)
                    {
                        throw new Exception($"此发票已在系统中存在，不允许重复使用。发票号码为【{inv}】");
                    }
                }
                parser.BeginTransaction();
                var secResult = parser.Save<IPaymentRequest>(entity);
                if (secResult.ResultFlag == false) throw new Exception("错误:" + secResult.ResultMessage);

                #region 发票信息回写到报销申请单
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "BaseEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.DocEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "BaseType";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.ObjectType;
                var resultSearch = parser.Search<IPayment>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                var payment = resultSearch.BusinessObjects.FirstOrDefault();
                if (payment != null)
                {
                    payment.VatCode = entity.VatCode;
                    payment.VatName = entity.VatName;
                    payment.VatRate = entity.VatRate;
                    payment.InvoiceDate = entity.InvoiceDate;
                    payment.InvoiceNo = entity.InvoiceNo;
                    payment.IsWaitInvoice = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    var resultSave = parser.Save<IPayment>(payment);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                }
                #endregion

                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

    }
}
