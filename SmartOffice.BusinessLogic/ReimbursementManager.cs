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
    /// 报销单
    /// </summary>
    public class ReimbursementManager : DocumentData<Reimbursement>
    {

        /// <summary>
        /// 获取当前用户未清的报销金额
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetReimburementBalance(int currentUserId)
        {
            var sql = $@"Select SUM(ISNULL(T0.Amount,0)) Amount
                                    From Reimbursement T0
	                                    INNER JOIN ReimbursementRequest T1 On T0.BaseType = T1.ObjType And T0.BaseEntry = T1.DocEntry
                                    where T0.Canceled = 'N' And T0.Closed='N' And T0.DocStatus = 'O'
	                                    And T1.CreatorId = {currentUserId}";
            var parser = new BusinessObjectParser();
            var result = parser.ExecuteScalar(sql);
            var balance = Convert.ToDecimal(string.IsNullOrEmpty(result.ToString()) ? "0" : result.ToString());
            return new WebApiResponse
            {
                RecordCount = 1,
                data = balance
            };
        }

        /// <summary>
        /// 公司内部自动生成收款单
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="parser"></param>
        /// <returns></returns>
        private WebApiResponse CreateReceiptPayment(Reimbursement Entity, int currentUserId, BusinessObjectParser parser)
        {
            if (String.IsNullOrEmpty(Entity.BPCode))
            {
                return new WebApiResponse
                {
                    RecordCount = 0,
                    data = "收款公司为空"
                };
            }
            if (Entity.IsInnerFee == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
            {
                var collection = new Collection();
                collection.BaseEntry = Entity.DocEntry.ToString();
                collection.BaseType = Entity.ObjectType;
                collection.CreateDate = Convert.ToDateTime(Entity.UpdateDate);
                collection.CreatorId = Convert.ToInt32(Entity.UpdatorId);
                collection.DocDate = Entity.DocDate;

                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "ACCode";
                con.ConditionType = emConditionType.FieldValue;
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Entity.InvCompanyId;
                con.Relationship = Relationship.AND;
                var searResult2 = parser.Search<IAccountingCompany>(cri);
                var accCompany = searResult2.BusinessObjects.FirstOrDefault();
                if (accCompany == null) throw new Exception("记账公司不存在");

                collection.BPCode = accCompany.BPCode;
                collection.BPName = accCompany.BPName;
                collection.CompanyId = Entity.CompanyId;
                collection.Bank = Entity.Bank;
                collection.AccountName = Entity.AccountName;
                collection.AccountCode = Entity.AccountCode;
                collection.Currency = Entity.Currency;
                collection.CostTypeCode = Entity.CostTypeCode;
                collection.CostTypeName = Entity.CostTypeName;
                collection.CostTypeType = Entity.CostTypeType;
                collection.PayType = Entity.PayType;
                collection.Amount = Entity.Amount;
                //业务伙伴中标记了该业务伙伴的记账公司，所以直接获取业务伙伴的记账公司

                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "BPCode";
                con.ConditionType = emConditionType.FieldValue;
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Entity.BPCode;
                con.Relationship = Relationship.AND;
                var searResult1 = parser.Search<IBusinessPartner>(cri);
                var bp = searResult1.BusinessObjects.FirstOrDefault();
                if (bp == null) throw new Exception("供应商公司不存在");
                collection.InvCompanyId = bp.InvCompanyId;
                collection.InvCompanyName = bp.InvCompanyName;

                collection.InvOrganizationCode = Entity.InvOrganizationCode;
                collection.InvOrganizationName = Entity.InvOrganizationName;
                collection.Attachments = Entity.Attachments;
                collection.Remarks = Entity.Remarks;

                var cm = new CollectionManager();
                return cm.Save(collection, currentUserId, parser);
            }

            return new WebApiResponse
            {
                RecordCount = 1,
                data = null
            };
        }

        /// <summary>
        /// 批量完结操作
        /// </summary>
        /// <param name="reimbursements">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <returns></returns>
        public WebApiResponse batchFinalSave(List<Reimbursement> reimbursements, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                var newUIEntities = new List<object>();
                foreach (var Entity in reimbursements)
                {
                    #region 重新获取凭证号，并做更新
                    if (Entity.Amount > 0 && Entity.PaymentType != Enumerator.emPaymentType.NoNeedPay)
                    {
                        BankVoucherNoOut<IReimbursement>(Entity, parser);
                    }
                    #endregion
                    var result = parser.Save(Entity);
                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                    newUIEntities.Add(Entity);
                    #region write back request order
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.ConditionType = emConditionType.FieldValue;
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = Entity.BaseEntry;
                    con.Relationship = Relationship.AND;
                    var searResult = parser.Search<IReimbursementRequest>(cri);
                    if (searResult.ResultFlag == false) throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);
                    #endregion
                    var requestEntity = searResult.BusinessObjects.FirstOrDefault();
                    if (requestEntity == null) throw new Exception("申请单据不存在，请检查");
                    #region 完结
                    requestEntity.Attachments = Entity.Attachments;
                    requestEntity.FinalState = Enumerator.emFinalState.Finish;
                    requestEntity.PayDate = Entity.PayDate;
                    requestEntity.InvDate = Entity.InvDate;
                    #region 使用备用金
                    if (Entity.PaymentType == Enumerator.emPaymentType.OtherCash)
                    {
                        PettyCashOut(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser, Entity.Commiession, Entity.Remarks);
                    }
                    #endregion
                    #region 有冲销借款，重新计算借款剩余情况
                    if (Entity.IsRepaymentBorrow == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.ReimbursementRepaymentLines)
                        {
                            #region 借款单回写
                            var borrowEntity = GetBorrowInfo(item.BaseEntry, parser);
                            borrowEntity.OpenAmount -= item.Amount;
                            if (borrowEntity.OpenAmount < 0)
                            {
                                throw new Exception("本次还款金额大于未还金额，请检查");
                            }
                            if (borrowEntity.OpenAmount == 0)
                            {
                                borrowEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                borrowEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            }
                            var _retSaveBorrow = parser.Save<IBorrow>(borrowEntity);
                            if (_retSaveBorrow.ResultFlag == false) throw new Exception("错误:" + _retSaveBorrow.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
                    //如果记账公司和收款公司属于内部公司，收款公司无需再申请收款，直接自动生成收款单
                    var receResult = CreateReceiptPayment(Entity, currentUserId, parser);
                    if (receResult.RecordCount < 0) throw new Exception(receResult.data.ToString());
                    #endregion
                    var secResult = parser.Save<IReimbursementRequest>(requestEntity);
                    if (secResult.ResultFlag == false) { throw new Exception("错误:" + secResult.ResultMessage); }
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = newUIEntities.Count,
                    data = newUIEntities
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }


        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Reimbursement Entity, int currentUserId, emSaveMethod method)
        {
            var parser = new BusinessObjectParser();
            parser.BeginTransaction();
            try
            {
                #region 重新获取凭证号，并做更新
                if (method == emSaveMethod.Finish)
                {
                    if (Entity.Amount > 0 && Entity.PaymentType != Enumerator.emPaymentType.NoNeedPay)
                    {
                        BankVoucherNoOut<IReimbursement>(Entity, parser);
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
                var searResult = parser.Search<IReimbursementRequest>(cri);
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
                    requestEntity.InvDate = Entity.InvDate;
                    #region 使用备用金
                    if (Entity.PaymentType == Enumerator.emPaymentType.OtherCash)
                    {
                        PettyCashOut(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser, Entity.Commiession, Entity.Remarks);
                    }
                    #endregion
                    #region 有冲销借款，重新计算借款剩余情况
                    if (Entity.IsRepaymentBorrow == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.ReimbursementRepaymentLines)
                        {
                            #region 借款单回写
                            var borrowEntity = GetBorrowInfo(item.BaseEntry, parser);
                            borrowEntity.OpenAmount -= item.Amount;
                            if (borrowEntity.OpenAmount < 0)
                            {
                                throw new Exception("本次还款金额大于未还金额，请检查");
                            }
                            if (borrowEntity.OpenAmount == 0)
                            {
                                borrowEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                borrowEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            }
                            var _retSaveBorrow = parser.Save<IBorrow>(borrowEntity);
                            if (_retSaveBorrow.ResultFlag == false) throw new Exception("错误:" + _retSaveBorrow.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
                    //如果记账公司和收款公司属于内部公司，收款公司无需再申请收款，直接自动生成收款单
                    var receResult = CreateReceiptPayment(Entity, currentUserId, parser);
                    if (receResult.RecordCount < 0) throw new Exception(receResult.data.ToString());

                }
                #endregion
                var secResult = parser.Save<IReimbursementRequest>(requestEntity);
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

        /// <summary>
        /// 检查发票是否重复
        /// </summary>
        /// <param name="list"></param>
        /// <returns></returns>
        private List<invList> checkInvoice(IReimbursementLines list)
        {
            var invDic = new List<invList>();
            foreach (var inv in list)
            {
                if (invDic.Where(key => key.InvoiceCode == inv.InvoiceCode && key.InvoiceNo == inv.InvoiceNo).Count() <= 0)
                {
                    invDic.Add(new invList { InvoiceCode = inv.InvoiceCode, InvoiceNo = inv.InvoiceNo });
                }
                else
                {
                    throw new Exception($"此发票号码在当前单据中重复，发票不允许重复使用，请检查单据。\r\n 发票代码为【{inv.InvoiceCode}】发票号码为【{inv.InvoiceNo}】");
                }
            }
            return invDic;
        }

        /// <summary>
        /// 保存发票信息
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveInvoice(Reimbursement entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var invDic = checkInvoice(entity.ReimbursementLines);
                try
                {
                    parser.BeginTransaction();
                    var secResult = parser.Save<IReimbursement>(entity);
                    if (secResult.ResultFlag == false) throw new Exception("错误:" + secResult.ResultMessage);

                    //检查发票是否存在
                    CheckInvoiceCodeExists(parser, entity.ObjectType, entity.DocEntry, invDic);

                    #region 发票信息回写到报销申请单
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.BaseEntry;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "ObjType";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.BaseType;
                    var resultSearch = parser.Search<IReimbursementRequest>(cri);
                    if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                    var request = resultSearch.BusinessObjects.FirstOrDefault();
                    foreach (var inv in entity.ReimbursementLines)
                    {
                        var line = request.ReimbursementRequestLines.Where(key => key.LineNum == inv.LineNum).FirstOrDefault();
                        line.Imgs = inv.Imgs;
                        line.ImgName = inv.ImgName;
                        line.InvoiceDate = inv.InvoiceDate;
                        line.AmountBeforeVat = inv.AmountBeforeVat;
                        line.AmountVat = inv.AmountVat;
                        line.InvoiceCode = inv.InvoiceCode;
                        line.InvoiceNo = inv.InvoiceNo;
                    }
                    request.IsWaitInvoice = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    var resultSave = parser.Save<IReimbursementRequest>(request);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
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
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
}
