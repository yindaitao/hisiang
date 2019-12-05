using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static SmartOffice.Common;


namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 付款单
    /// </summary>
    public class PaymentManager : DocumentData<Payment>
    {
        /// <summary>
        /// 获取当前用户未清的数据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetPaymentList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);

            var con = cri.Conditions.New();
            con.FieldName = "Canceled";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "N";
            con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "Closed";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "Y";
            con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "DocStatus";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "C";
            con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "IsPettyCash";
            con.Operation = emOperateSymbol.NOT_EQUAL;
            con.ConditionValue = "Y";
            con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "OpenAmount";
            con.Operation = emOperateSymbol.GRATER_THAN;
            con.ConditionValue = 0;
            con.Relationship = Relationship.AND;

            return GetRecordsForCurrentUser(cri, currentUserId);
        }

        /// <summary>
        /// 公司内部自动生成收款单
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <returns></returns>
        public WebApiResponse AutoReceipt(Payment Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {

                var cria = new Criteria();
                var con = cria.Conditions.New();
                con.FieldName = "BPCode";
                con.ConditionType = emConditionType.FieldValue;
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Entity.BPCode;
                con.Relationship = Relationship.AND;
                var searResult1 = parser.Search<IBusinessPartner>(cria);
                var searResult1B = searResult1.BusinessObjects.First();
                if (searResult1B.BPType == Enumerator.emBPType.BranchOffice)
                {
                    var collection = new Collection();
                    collection.BaseEntry = Entity.DocEntry.ToString();
                    collection.BaseType = Entity.ObjectType;
                    collection.CreateDate = Convert.ToDateTime(Entity.UpdateDate);
                    collection.CreatorId = Convert.ToInt32(Entity.UpdatorId);
                    collection.Canceled = Entity.Canceled;
                    collection.Closed = Entity.Closed;
                    collection.DocStatus = Entity.DocStatus;
                    collection.Approve = Entity.Approve;
                    collection.ApproveStatus = Entity.ApproveStatus;
                    collection.ApproveComments = Entity.ApproveComments;
                    collection.ApprovalCount = Entity.ApprovalCount;
                    collection.FinalState = Entity.FinalState;
                    collection.Remarks = Entity.Remarks;
                    collection.DocDate = Entity.DocDate;
                    collection.BPCode = Entity.InvCompanyId;
                    collection.BPName = Entity.InvCompanyName;
                    collection.CompanyId = Entity.InvCompanyId;
                    collection.CompanyName = Entity.InvCompanyName;
                    collection.Bank = Entity.Bank;
                    collection.AccountName = Entity.AccountName;
                    collection.AccountCode = Entity.AccountCode;
                    collection.Currency = Entity.Currency;
                    collection.CostTypeCode = Entity.CostTypeCode;
                    collection.CostTypeName = Entity.CostTypeName;
                    collection.CostTypeType = Entity.CostTypeType;
                    collection.ContractEntry = Entity.ContractEntry;
                    collection.ContractCode = Entity.ContractCode;
                    collection.ContractName = Entity.ContractName;
                    collection.ContractTerm = Entity.ContractTerm;
                    collection.PayType = Entity.PayType;
                    collection.Amount = Entity.Amount;
                    collection.InvCompanyId = Entity.BPCode;
                    collection.InvCompanyName = Entity.BPName;
                    collection.InvOrganizationCode = Entity.InvOrganizationCode;
                    collection.InvOrganizationName = Entity.InvOrganizationName;
                    collection.IsInspectAgain = Enumerator.emYesOrNo.Yes;
                    collection.InspectUserId = Entity.InspectUserId;
                    collection.InspectUserName = Entity.InspectUserName;
                    if (Entity.PaymentType == Enumerator.emPaymentType.Company) {
                        collection.CollectionType = Enumerator.emCollectionType.Company;
                    } else {
                        collection.CollectionType = Enumerator.emCollectionType.OtherCash;
                    }
                   
                    collection.VoucherNo = Entity.VoucherNo;
                    collection.PayDate = Entity.PayDate;
                    collection.BankCode = Entity.BankCode;
                    collection.BankAccount = Entity.BankAccount;
                    collection.CommiessionCurrency = Entity.CommiessionCurrency;
                    collection.Commiession = Entity.Commiession;
                    collection.Attachments = Entity.Attachments;
                    collection.IsJE = Enumerator.emYesOrNo.Yes;
                    collection.JournalEntry = Entity.JournalEntry;
                    var conllectiona = parser.Save<ICollection>(collection);
                    if (conllectiona.ResultFlag == false) { throw new Exception("错误:" + conllectiona.ResultMessage); }
                }

            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
            return new WebApiResponse()
            {
              
            };
        }

        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Payment Entity, int currentUserId, emSaveMethod method)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                #region 重新获取凭证号，并做更新
                if (method == emSaveMethod.Finish)
                {
                    if (Entity.Amount > 0)
                    {
                        BankVoucherNoOut<IPayment>(Entity, parser);
                    }
                }
                #endregion
                var result = parser.Save(Entity);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                #region write back request order
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.ConditionType = emConditionType.FieldValue;
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Entity.BaseEntry;
                con.Relationship = Relationship.AND;
                var searResult = parser.Search<IPaymentRequest>(cri);
                if (searResult.ResultFlag == false) throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);
                #endregion
                var requestEntity = searResult.BusinessObjects.FirstOrDefault();
                if (requestEntity == null) throw new Exception("申请单据不存在，请检查");
                #region 作废
                if (method == emSaveMethod.Canceled)
                {
                    requestEntity.FinalState = Enumerator.emFinalState.Delete;
                    requestEntity.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                }
                #endregion
                #region 完结
                if (method == emSaveMethod.Finish)
                {
                    requestEntity.Attachments = Entity.Attachments;
                    requestEntity.FinalState = Enumerator.emFinalState.Finish;
                    requestEntity.PayDate = Entity.PayDate;
                    if (Entity.PaymentType == null) throw new Exception("请选择从哪个账户支付");
                }
                #endregion
                var secResult = parser.Save<IPaymentRequest>(requestEntity);
                if (secResult.ResultFlag == false) { throw new Exception("错误:" + secResult.ResultMessage); }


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
                data = Entity
            };
        }
    }
}
