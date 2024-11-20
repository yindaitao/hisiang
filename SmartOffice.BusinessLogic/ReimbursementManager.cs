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
	--INNER JOIN ReimbursementRequest T1 On T0.BaseType = T1.ObjType  And T0.BaseEntry = T1.DocEntry
where T0.Canceled = 'N' And T0.Closed='N' And T0.DocStatus = 'O' 
	And T0.CreatorId = {currentUserId}";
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


                    #region 有冲销应付款，重新计算应付余额情况
                    if (Entity.IsRepaymentAccountsPayable == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.ReimbursementAccountsPayableLines)
                        {
                            #region 应付款单回写
                            var accEntity = GetAccountsPayableInfo(item.BaseEntry, parser);
                            accEntity.OpenAmount -= item.Amount;
                            if (accEntity.OpenAmount < 0)
                            {
                                throw new Exception("本次冲销金额大于未清余额，请检查");
                            }
                            if (accEntity.OpenAmount == 0)
                            {
                                accEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                accEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            }
                            var _retSaveAcc = parser.Save<IAccountsPayable>(accEntity);
                            if (_retSaveAcc.ResultFlag == false) throw new Exception("错误:" + _retSaveAcc.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
                    #region 有冲销预收款，重新计算预收余额情况
                    if (Entity.IsRepaymentReceive == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.ReimbursementAdvanceReceiveLines)
                        {
                            #region 预收款单回写
                            var advEntity = GetAdvanceReceiveInfo(item.BaseEntry, parser);
                            advEntity.OpenAmount -= item.Amount;
                            if (advEntity.OpenAmount < 0)
                            {
                                throw new Exception("本次冲销金额大于未清余额，请检查");
                            }
                            if (advEntity.OpenAmount == 0)
                            {
                                advEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                advEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            }
                            var _retSaveAdv = parser.Save<IAdvanceReceive>(advEntity);
                            if (_retSaveAdv.ResultFlag == false) throw new Exception("错误:" + _retSaveAdv.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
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
                    #region 折旧运行之后生成的报销单作废时  对应月份折旧数据删除
                    if (!string.IsNullOrEmpty(Entity.ReimbursementLines.FirstOrDefault().AssetCode))
                    {
                        foreach (var inner in Entity.ReimbursementLines)
                        {
                            var criD = new Criteria();
                            var conD = criD.Conditions.New();
                            conD.FieldName = "ItemCode";
                            conD.ConditionType = emConditionType.FieldValue;
                            conD.Operation = emOperateSymbol.EQUAL;
                            conD.ConditionValue = inner.AssetCode;
                            conD.Relationship = Relationship.AND;
                            conD = criD.Conditions.New();
                            conD.FieldName = "DepreclationDate";
                            conD.ConditionType = emConditionType.FieldValue;
                            conD.Operation = emOperateSymbol.EQUAL;
                            conD.ConditionValue = Convert.ToDateTime(Entity.InvDate + "-01");
                            conD.Relationship = Relationship.AND;
                            var resD = parser.Search<Depreclation>(criD);
                            if (resD.ResultFlag == false) throw new Exception("查询折旧数据时错误：" + resD.ResultMessage);
                            var resDResult = resD.BusinessObjects.FirstOrDefault();
                            resDResult.UIStatus = Enumerator.emUIStatus.Delete;
                            var resDepResult = parser.Save<Depreclation>(resDResult);
                            if (resDepResult.ResultFlag == false) { throw new Exception("删除折旧记录错误:" + resDepResult.ResultMessage); }
                        }
                    }
                    #endregion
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
                                borrowEntity.ItemStatus = Enumerator.emItemStatus.Close;
                            }
                            var _retSaveBorrow = parser.Save<IBorrow>(borrowEntity);
                            if (_retSaveBorrow.ResultFlag == false) throw new Exception("错误:" + _retSaveBorrow.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
                    #region 有冲预付款，重新计算预付款剩余情况
                    if (Entity.IsRepaymentPrepay == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.ReimbursementPrepaymentLines)
                        {
                            #region 预付款回写
                            var pepreEntity = GetPePrePaymentInfo(item.BaseEntry, parser);
                            pepreEntity.OpenCollAmount -= item.Amount;
                            if (pepreEntity.OpenCollAmount < 0)
                            {
                                throw new Exception("本次还款金额大于未还金额，请检查");
                            }
                            if (pepreEntity.OpenCollAmount == 0)
                            {
                                pepreEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                pepreEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                pepreEntity.WriteOffStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;//核销金额等于0.核销状态变为已清
                            }
                            var _retSavePePrePayment = parser.Save<IPePrePayment>(pepreEntity);
                            if (_retSavePePrePayment.ResultFlag == false) throw new Exception("错误:" + _retSavePePrePayment.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
                    #region 有冲销应付款，重新计算应付余额情况
                    if (Entity.IsRepaymentAccountsPayable == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.ReimbursementAccountsPayableLines)
                        {
                            #region 应付款单回写
                            var accEntity = GetAccountsPayableInfo(item.BaseEntry, parser);
                            accEntity.OpenAmount -= item.Amount;
                            if (accEntity.OpenAmount < 0)
                            {
                                throw new Exception("本次冲销金额大于未清余额，请检查");
                            }
                            if (accEntity.OpenAmount == 0)
                            {
                                accEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                accEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            }
                            var _retSaveAcc = parser.Save<IAccountsPayable>(accEntity);
                            if (_retSaveAcc.ResultFlag == false) throw new Exception("错误:" + _retSaveAcc.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
                    #region 生成付款单(已注释)
                    //Payment payment = new Payment();
                    #region 序列号
                    //var serial = new SerialNumberManager();
                    //var serialResult = serial.GetDocSerialNumber("CN", parser);
                    //if (serialResult.RecordCount == 1)
                    //{
                    //    payment.DocNum = serialResult.data.ToString();
                    //    var saveSerial = serial.SaveDocSerialNumber(parser, "CN", payment.DocNum);
                    //}
                    #endregion
                    //payment.DocDate = DateTime.Now;
                    //payment.CompanyId = Entity.CompanyId;
                    //payment.ReimbursementType = Entity.ReimbursementType;
                    //payment.ShareType = Entity.ShareType;
                    //payment.PayType = Entity.PayType;
                    //payment.Invoice = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    //payment.Amount = Entity.Amount;
                    //payment.InvCompanyId = Entity.InvCompanyId;
                    //payment.InvOrganizationCode = Entity.InvOrganizationCode;
                    //payment.PaymentType = Entity.PaymentType;
                    //payment.BaseEntry = Entity.DocEntry.ToString();
                    //payment.BaseType = Entity.ObjectType;
                    //payment.VoucherNo = Entity.VoucherNo;
                    //payment.PayDate = Entity.PayDate;
                    //payment.BankCode = Entity.BankCode;
                    //payment.BankAccount = Entity.BankAccount;
                    //payment.CommiessionCurrency = Entity.CommiessionCurrency;
                    //payment.Commiession = Entity.Commiession;
                    //payment.Attachments = Entity.Attachments;
                    //payment.PayDate = Entity.PayDate;
                    //payment.BPCode = Entity.BPCode;
                    //payment.CostTypeCode = Entity.CostTypeCode;
                    //payment.CostTypeType = Entity.CostTypeType;
                    //payment.Bank = Entity.Bank;
                    //payment.AccountCode = Entity.AccountCode;
                    //payment.AccountName = Entity.AccountName;
                    //payment.Currency = Entity.Currency;
                    //payment.PaymentOrderType = Enumerator.emPaymentOrderType.Cash;

                    //payment.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    //payment.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    //payment.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                    //payment.FinalState = Enumerator.emFinalState.Finish;

                    //payment.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    //payment.OtherTip = Entity.OperatingRemarks;
                    //payment.Remarks = Entity.Remarks;

                    //PaymentLine line = new PaymentLine();
                    //line.LineNum = 1;
                    //line.BaseEntry = Entity.DocEntry.ToString();
                    //line.BaseType = Entity.ObjectType;
                    //line.DocNum = Entity.DocNum;
                    //line.Amount = Entity.Amount;

                    //payment.PaymentLines.Add(line);

                    //var res_Pay = parser.Save<Payment>(payment);
                    //if (!res_Pay.ResultFlag)
                    //{
                    //    throw new Exception("错误:" + res_Pay.ResultMessage);
                    //}
                    #endregion

                    #region 如果是固定资产清理，1.固定资产状态调整为已清  2.生成一条折旧记录
                    if (Entity.FixHandle == "资产清理")
                    {
                        var reimLineF = Entity.ReimbursementLines.FirstOrDefault();
                        var criF = new Criteria();
                        var conF = criF.Conditions.New();
                        conF.FieldName = "AssetCode";
                        conF.ConditionType = emConditionType.FieldValue;
                        conF.Operation = emOperateSymbol.EQUAL;
                        conF.ConditionValue = reimLineF.AssetCode;
                        conF.Relationship = Relationship.AND;
                        var searF = parser.Search<FixedAssets>(criF);
                        if (searF.ResultFlag == false) throw new Exception("查询固定资产时错误：" + searF.ResultMessage);
                        var FixObj = searF.BusinessObjects.FirstOrDefault();
                        FixObj.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                        FixObj.RemainLife = 0;
                        var Fixres = parser.Save<FixedAssets>(FixObj);
                        if (!Fixres.ResultFlag)
                        {
                            throw new Exception("固定资产保存失败,信息:" + Fixres.ResultMessage.ToString());
                        }
                        //生成一条折旧记录
                        var EntityNew = new Depreclation();
                        EntityNew.CreatorId = currentUserId;
                        EntityNew.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                        EntityNew.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                        EntityNew.CompanyId = "seajet";
                        EntityNew.CreateDate = DateTime.Now;
                        EntityNew.CreatorId = currentUserId;
                        EntityNew.DepreciationAmount = Entity.ReimbursementAmount;
                        EntityNew.DepreclationDate = Convert.ToDateTime(Entity.InvDate);
                        EntityNew.DocEntry = new DepreclationManager().GetMaxDocEntry();
                        EntityNew.DocNum = EntityNew.DocEntry.ToString();
                        EntityNew.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;
                        EntityNew.InvCompanyId = FixObj.InvCompanyId;
                        EntityNew.InvOrganizationCode = FixObj.InvOrganizationCode;
                        EntityNew.ItemCode = FixObj.AssetCode;
                        EntityNew.ItemName = FixObj.AssetName;
                        EntityNew.ObjectType = "Depreclation";
                        EntityNew.UIStatus = Enumerator.emUIStatus.New;
                        var resultD = parser.Save<Depreclation>(EntityNew);
                        if (!resultD.ResultFlag)
                        {
                            throw new Exception("折旧记录保存失败,信息:" + resultD.ResultMessage.ToString());
                        }
                    }
                    #endregion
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
        /// 保存凭单备注，其他提示
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <returns></returns>
        public WebApiResponse SaveRemarks(Reimbursement Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            parser.BeginTransaction();
            try
            {
                #region write back request order
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.ConditionType = emConditionType.FieldValue;
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Entity.DocEntry;
                con.Relationship = Relationship.AND;
                var searResult = parser.Search<IReimbursement>(cri);
                if (searResult.ResultFlag == false) throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);
                #endregion
                var reimEntity = searResult.BusinessObjects.FirstOrDefault();
                if (reimEntity == null) throw new Exception("申请单据不存在，请检查");
                reimEntity.Remarks = Entity.Remarks;
                reimEntity.OperatingRemarks = Entity.OperatingRemarks;
                var result = parser.Save(reimEntity);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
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
                if (String.IsNullOrEmpty(inv.InvoiceCode) && String.IsNullOrEmpty(inv.InvoiceNo))
                {
                    continue;
                }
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

        /// <summary>
        /// 固定资产资本化
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveCapitalization(Reimbursement entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                try
                {
                    parser.BeginTransaction();


                    foreach (var item in entity.ReimbursementLines)
                    {
                        var newObj = new FixedAssets();
                        #region 查找固定资产是否已经资本化
                        var cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.FieldName = "AssetCode";
                        con.ConditionType = emConditionType.FieldValue;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.AssetCode;
                        var searResult = parser.Search<IFixedAssets>(cri);
                        if (searResult.BusinessObjects.Count >= 1)
                        {
                            throw new Exception("固定资产已经存在，不能重复资本化！" + searResult.ResultMessage);
                        }
                        #endregion
                        //查找固定资产编码
                        var result = parser.SearchCounter<IFixedAssets>();
                        result = result == 0 ? 0 : result;
                        result++;
                        var resourceId = "ZH" + result.ToString("0000");

                        newObj.Activated = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        newObj.AssetCode = resourceId;
                        newObj.AssetName = item.AssetName;
                        newObj.Qty = 1;
                        #region 发票类型是否含税
                        decimal total = 0;
                        var criqtotal = new Criteria();
                        var conqtotal = criqtotal.Conditions.New();
                        conqtotal.FieldName = "Code";
                        conqtotal.ConditionType = emConditionType.FieldValue;
                        conqtotal.Operation = emOperateSymbol.EQUAL;
                        conqtotal.ConditionValue = item.VatCode;
                        var searResultotal = parser.Search<Vat>(criqtotal);
                        if (searResultotal.BusinessObjects.Count > 0)
                        {
                            var resTotal = searResultotal.BusinessObjects.FirstOrDefault();
                            if (resTotal.InvoiceType == Enumerator.emInvoiceType.Dedicated)//专票含税
                            {
                                total = (decimal)item.AmountBeforeVat;
                            }
                            else
                            {
                                total = item.Amount;
                            }
                        }
                        else
                        {
                            throw new Exception("发票类型不存在！" + searResult.ResultMessage);
                        }
                        #endregion
                        newObj.APC = total;//原值
                        newObj.SalvageVal = Math.Round(total * 5 / 100, 2);//残值 = 原值 * 0.05
                        newObj.OrDpAcc = newObj.APC - newObj.SalvageVal;
                        newObj.CreatorId = entity.CreatorId;
                        newObj.CreateDate = new DateTime();
                        newObj.CompanyId = entity.CompanyId;
                        newObj.InvCompanyId = entity.InvCompanyId;
                        newObj.BaseType = entity.ObjectType;
                        newObj.BaseEntry = entity.DocEntry;
                        #region 分摊行数
                        var avg = 0;
                        var criqty = new Criteria();
                        var conqty = criqty.Conditions.New();
                        conqty.FieldName = "DocEntry";
                        conqty.ConditionType = emConditionType.FieldValue;
                        conqty.Operation = emOperateSymbol.EQUAL;
                        conqty.ConditionValue = entity.DocEntry;
                        var searResultqty = parser.Search<ReimbursementDividingLine>(criqty);
                        if (searResultqty.BusinessObjects.Count > 0)
                        {
                            avg = searResultqty.BusinessObjects.Count;
                        }
                        #endregion
                        var index = 0;
                        foreach (var oldLine in entity.ReimbursementDividingLines)
                        {
                            index = index + 1;
                            var newline = newObj.FixedAssetDividingLines.New();
                            newline.AssetCode = resourceId;
                            newline.LineNum = oldLine.LineNum;
                            newline.Remarks = oldLine.Remarks;
                            newline.Amount = newObj.APC / avg;
                            if (avg == index)
                            {
                                newline.Amount = newObj.APC - (newObj.APC / avg) * (avg - 1);
                            }
                            newline.Count = oldLine.Count;
                            newline.InvOrganizationCode = oldLine.InvOrganizationCode;
                            newline.EmployeeId = oldLine.EmployeeId;
                            newline.DocDate = oldLine.DocDate;
                        }
                        var resFix = parser.Save<IFixedAssets>(newObj);
                        if (resFix.ResultFlag == false) throw new Exception(resFix.ResultMessage);
                        //回写报销明细里的固定资产编码
                        item.AssetCode = resourceId;
                        var saveRe = parser.Save<IReimbursementLine>(item);
                        if (saveRe.ResultFlag == false) { throw new Exception("错误:" + saveRe.ResultMessage); }
                    }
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
