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
using System.Threading;
using MagicBox.Log;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 出纳单
    /// </summary>
    public class CashManager : DocumentData<Cash>
    {

        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Cash Entity, int currentUserId, emSaveMethod method)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                #region 重新获取凭证号，并做更新
                if (method == emSaveMethod.Finish)
                {
                    if (Entity.Amount > 0 && Entity.PaymentType != Enumerator.emPaymentType.NoNeedPay)
                    {
                        BankVoucherNoOut<ICash>(Entity, parser);
                    }
                }
                #endregion

                #region 作废
                if (method == emSaveMethod.Canceled)
                {
                    Entity.FinalState = Enumerator.emFinalState.Delete;
                    Entity.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    #region 回写需要付款的单据
                    foreach (CashLine line in Entity.CashLines)
                    {
                        switch (line.BaseType)
                        {
                            case "Reimbursement":
                                var cri_Rei = new Criteria();
                                var con_Rei = cri_Rei.Conditions.New();
                                con_Rei.FieldName = "DocEntry";
                                con_Rei.Operation = emOperateSymbol.EQUAL;
                                con_Rei.ConditionValue = line.BaseEntry;
                                con_Rei.Relationship = Relationship.AND;
                                var res_Rei = parser.Search<Reimbursement>(cri_Rei);
                                if (res_Rei.ResultFlag == false) throw new Exception(res_Rei.ResultMessage);
                                var Rei = res_Rei.BusinessObjects.FirstOrDefault();
                                if (Rei.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                                {
                                    int lineIndex = Entity.CashLines.IndexOf(line);
                                    throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                }
                                //Rei.ReimbursementType = (Enumerator.emReimbursementType)Entity.ReimbursementType;
                                //Rei.ShareType = Entity.ShareType;
                                //Rei.PayType = Entity.PayType;
                                //Rei.PaymentType = Entity.PaymentType;
                                Rei.VoucherNo = null;
                                Rei.PayDate = null;
                                Rei.BankCode = null;
                                Rei.BankAccount = null;
                                Rei.CommiessionCurrency = null;
                                Rei.Commiession = 0;
                                Rei.Attachments = null;
                                Rei.PayDate = null;
                                Rei.BPCode = null;
                                Rei.Bank = null;
                                Rei.AccountCode = null;
                                Rei.AccountName = null;
                                Rei.Currency = null;

                                Rei.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                Rei.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                Rei.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;
                                Rei.FinalState = Enumerator.emFinalState.Waitting;
                                var saveRei = parser.Save<Reimbursement>(Rei);
                                if (saveRei.ResultFlag == false) { throw new Exception("错误:" + saveRei.ResultMessage); }
                                #region 有冲销借款，重新计算借款剩余情况
                                if (Rei.IsRepaymentBorrow == Enumerator.emYesOrNo.Yes)
                                {
                                    foreach (var item in Rei.ReimbursementRepaymentLines)
                                    {
                                        #region 借款单回写
                                        var borrowEntity = GetBorrowInfo(item.BaseEntry, parser);
                                        borrowEntity.OpenAmount += item.Amount;
                                        borrowEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;
                                        borrowEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                        if (borrowEntity.OpenAmount > borrowEntity.Amount)
                                        {
                                            throw new Exception($"回写借款单时失败，未清金额大于借款单金额，请检查，单号：【{item.BaseEntry}】");
                                        }
                                        var _retSaveBorrow = parser.Save<IBorrow>(borrowEntity);
                                        if (_retSaveBorrow.ResultFlag == false) throw new Exception("错误:" + _retSaveBorrow.ResultMessage);
                                        #endregion
                                    }
                                }
                                #endregion
                                #region 有冲预付款，重新计算预付款剩余情况
                                if (Rei.IsRepaymentPrepay == Enumerator.emYesOrNo.Yes)
                                {
                                    foreach (var item in Rei.ReimbursementPrepaymentLines)
                                    {
                                        #region 预付款回写
                                        var pepreEntity = GetPePrePaymentInfo(item.BaseEntry, parser);
                                        pepreEntity.OpenAmount += item.Amount;
                                        pepreEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;
                                        pepreEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                        if (pepreEntity.OpenAmount > pepreEntity.Amount)
                                        {
                                            throw new Exception($"回写预付款单时失败，未清金额大于借款单金额，请检查，单号：【{item.BaseEntry}】");
                                        }
                                        var _retSavePePrePayment = parser.Save<IPePrePayment>(pepreEntity);
                                        if (_retSavePePrePayment.ResultFlag == false) throw new Exception("错误:" + _retSavePePrePayment.ResultMessage);
                                        #endregion
                                    }
                                }
                                #endregion
                                #region 有收款，重新计算收款未清情况
                                if (Rei.IsRepaymentCollect == Enumerator.emYesOrNo.Yes)
                                {
                                    foreach (var item in Rei.ReimbursementCollectionLines)
                                    {
                                        #region 收款回写
                                        var collectEntity = GetCollectionInfo(item.BaseEntry, parser);
                                        collectEntity.OpenReiAmount += item.Amount;
                                        collectEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;
                                        collectEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                        if (collectEntity.OpenReiAmount > collectEntity.Amount)
                                        {
                                            throw new Exception($"回写收款单时失败，未清金额大于借款单金额，请检查，单号：【{item.BaseEntry}】");
                                        }
                                        var _retSaveCollection = parser.Save<ICollection>(collectEntity);
                                        if (_retSaveCollection.ResultFlag == false) throw new Exception("错误:" + _retSaveCollection.ResultMessage);
                                        #endregion
                                    }
                                }
                                #endregion

                                break;
                            case "BusinessTravel":
                                //var cri_BT = new Criteria();
                                //var con_BT = cri_BT.Conditions.New();
                                //con_BT.FieldName = "DocEntry";
                                //con_BT.Operation = emOperateSymbol.EQUAL;
                                //con_BT.ConditionValue = line.BaseEntry;
                                //con_BT.Relationship = Relationship.AND;
                                //var res_BT = parser.Search<BusinessTravel>(cri_BT);
                                //if (res_BT.ResultFlag == false) throw new Exception(res_BT.ResultMessage);
                                //var BT = res_BT.BusinessObjects.FirstOrDefault();
                                //if (BT.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                                //{
                                //    int lineIndex = Entity.CashLines.IndexOf(line);
                                //    throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                //}
                                ////BT.ReimbursementType = (Enumerator.emReimbursementType)Entity.ReimbursementType;
                                ////BT.ShareType = Entity.ShareType;
                                //BT.PayType = Entity.PayType;
                                //BT.PaymentType = Entity.PaymentType;
                                //BT.VoucherNo = Entity.VoucherNo;
                                //BT.PayDate = Entity.PayDate;
                                //BT.BankCode = Entity.BankCode;
                                //BT.BankAccount = Entity.BankAccount;
                                //BT.CommiessionCurrency = Entity.CommiessionCurrency;
                                //if (Entity.CashLines.IndexOf(line) == 0)
                                //{
                                //    BT.Commiession = Entity.Commiession == null ? 0 : (decimal)Entity.Commiession;
                                //}
                                //BT.Attachments = Entity.Attachments;
                                //BT.PayDate = Entity.PayDate;
                                //BT.Bank = Entity.Bank;
                                //BT.AccountCode = Entity.AccountCode;
                                //BT.AccountName = Entity.AccountName;
                                //BT.Currency = Entity.Currency;
                                //BT.PaymentType = Entity.PaymentType;

                                //BT.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                //BT.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                //BT.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                //BT.FinalState = Enumerator.emFinalState.Finish;
                                //var saveBT = parser.Save<BusinessTravel>(BT);
                                //if (saveBT.ResultFlag == false) { throw new Exception("错误:" + saveBT.ResultMessage); }
                                ////回写对应申请单据
                                //var criBT = new Criteria();
                                //var conBT = criBT.Conditions.New();
                                //conBT.FieldName = "DocEntry";
                                //conBT.Operation = emOperateSymbol.EQUAL;
                                //conBT.ConditionValue = BT.BaseEntry;
                                //conBT.Relationship = Relationship.AND;
                                //var resBT = parser.Search<IBusinessTravelRequest>(criBT);
                                //if (resBT.ResultFlag == false) throw new Exception(resBT.ResultMessage);
                                //var resBTi = resBT.BusinessObjects.FirstOrDefault();
                                //resBTi.Attachments = BT.Attachments;
                                //resBTi.FinalState = Enumerator.emFinalState.Finish;
                                //resBTi.PayDate = BT.PayDate;
                                //var secResultBT = parser.Save<IBusinessTravelRequest>(resBTi);
                                //if (secResultBT.ResultFlag == false) { throw new Exception("错误:" + secResultBT.ResultMessage); }
                                break;
                            case "Borrow":
                                //var cri_Bor = new Criteria();
                                //var con_Bor = cri_Bor.Conditions.New();
                                //con_Bor.FieldName = "DocEntry";
                                //con_Bor.Operation = emOperateSymbol.EQUAL;
                                //con_Bor.ConditionValue = line.BaseEntry;
                                //con_Bor.Relationship = Relationship.AND;
                                //var res_Bor = parser.Search<Borrow>(cri_Bor);
                                //if (res_Bor.ResultFlag == false) throw new Exception(res_Bor.ResultMessage);
                                //var Bor = res_Bor.BusinessObjects.FirstOrDefault();
                                //if (Bor.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                                //{
                                //    int lineIndex = Entity.CashLines.IndexOf(line);
                                //    throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                //}
                                //Bor.PayType = Entity.PayType;
                                //Bor.PaymentType = Entity.PaymentType;
                                //Bor.VoucherNo = Entity.VoucherNo;
                                //Bor.PayDate = Entity.PayDate;
                                //Bor.BankCode = Entity.BankCode;
                                //Bor.BankAccount = Entity.BankAccount;
                                //Bor.CommiessionCurrency = Entity.CommiessionCurrency;
                                //if (Entity.CashLines.IndexOf(line) == 0)
                                //{
                                //    Bor.Commiession = Entity.Commiession == null ? 0 : (decimal)Entity.Commiession;
                                //}
                                //Bor.Attachments = Entity.Attachments;
                                //Bor.PayDate = Entity.PayDate;
                                //Bor.PaymentType = Entity.PaymentType;

                                //Bor.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                //Bor.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                //Bor.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                //Bor.FinalState = Enumerator.emFinalState.Finish;
                                //var saveBor = parser.Save<Borrow>(Bor);
                                //if (saveBor.ResultFlag == false) { throw new Exception("错误:" + saveBor.ResultMessage); }
                                ////回写对应申请单据
                                //var criBor = new Criteria();
                                //var conBor = criBor.Conditions.New();
                                //conBor.FieldName = "DocEntry";
                                //conBor.Operation = emOperateSymbol.EQUAL;
                                //conBor.ConditionValue = Bor.BaseEntry;
                                //conBor.Relationship = Relationship.AND;
                                //var resBor = parser.Search<IBorrowRequest>(criBor);
                                //if (resBor.ResultFlag == false) throw new Exception(resBor.ResultMessage);
                                //var ReiBor = resBor.BusinessObjects.FirstOrDefault();
                                //ReiBor.Attachments = Bor.Attachments;
                                //ReiBor.FinalState = Enumerator.emFinalState.Finish;
                                //ReiBor.PayDate = Bor.PayDate;
                                //var secResultbor = parser.Save<IBorrowRequest>(ReiBor);
                                //if (secResultbor.ResultFlag == false) { throw new Exception("错误:" + secResultbor.ResultMessage); }
                                break;
                            case "Payment":
                                //var cri_Pay = new Criteria();
                                //var con_Pay = cri_Pay.Conditions.New();
                                //con_Pay.FieldName = "DocEntry";
                                //con_Pay.Operation = emOperateSymbol.EQUAL;
                                //con_Pay.ConditionValue = line.BaseEntry;
                                //con_Pay.Relationship = Relationship.AND;
                                //var res_Pay = parser.Search<Payment>(cri_Pay);
                                //if (res_Pay.ResultFlag == false) throw new Exception(res_Pay.ResultMessage);
                                //var Pay = res_Pay.BusinessObjects.FirstOrDefault();
                                //if (Pay.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                                //{
                                //    int lineIndex = Entity.CashLines.IndexOf(line);
                                //    throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                //}
                                ////Pay.ReimbursementType = (Enumerator.emReimbursementType)Entity.ReimbursementType;
                                ////Pay.ShareType = Entity.ShareType;
                                //Pay.PayType = Entity.PayType;
                                //Pay.PaymentType = Entity.PaymentType;
                                //Pay.VoucherNo = Entity.VoucherNo;
                                //Pay.PayDate = Entity.PayDate;
                                //Pay.BankCode = Entity.BankCode;
                                //Pay.BankAccount = Entity.BankAccount;
                                //Pay.CommiessionCurrency = Entity.CommiessionCurrency;
                                //if (Entity.CashLines.IndexOf(line) == 0)
                                //{
                                //    Pay.Commiession = Entity.Commiession == null ? 0 : (decimal)Entity.Commiession;
                                //}
                                //Pay.Attachments = Entity.Attachments;
                                //Pay.PayDate = Entity.PayDate;
                                //Pay.BPCode = Entity.BPCode;
                                //Pay.Bank = Entity.Bank;
                                //Pay.AccountCode = Entity.AccountCode;
                                //Pay.AccountName = Entity.AccountName;
                                //Pay.Currency = Entity.Currency;
                                //Pay.PaymentType = Entity.PaymentType;

                                //Pay.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                //Pay.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                //Pay.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                //Pay.FinalState = Enumerator.emFinalState.Finish;
                                //var savePay = parser.Save<Payment>(Pay);
                                //if (savePay.ResultFlag == false) { throw new Exception("错误:" + savePay.ResultMessage); }
                                ////回写对应申请单据
                                //var criP = new Criteria();
                                //var conP = criP.Conditions.New();
                                //conP.FieldName = "DocEntry";
                                //conP.Operation = emOperateSymbol.EQUAL;
                                //conP.ConditionValue = Pay.BaseEntry;
                                //conP.Relationship = Relationship.AND;
                                //var resP = parser.Search<IPaymentRequest>(criP);
                                //if (resP.ResultFlag == false) throw new Exception(resP.ResultMessage);
                                //var ReiP = resP.BusinessObjects.FirstOrDefault();
                                //ReiP.Attachments = Pay.Attachments;
                                //ReiP.FinalState = Enumerator.emFinalState.Finish;
                                //ReiP.PayDate = Pay.PayDate;
                                //var secResultPay = parser.Save<IPaymentRequest>(ReiP);
                                //if (secResultPay.ResultFlag == false) { throw new Exception("错误:" + secResultPay.ResultMessage); }
                                ////如果记账公司和收款公司属于内部公司，收款公司无需再申请收款，直接自动生成收款单
                                //var receResult = AutoReceipt(Pay, currentUserId, parser);
                                //if (receResult.RecordCount < 0) throw new Exception(receResult.data.ToString());
                                break;
                        }
                    }
                    #endregion
                }
                #endregion

                if (String.IsNullOrEmpty(Entity.DocNum))
                {
                    #region 序列号
                    var serial = new SerialNumberManager();
                    var serialResult = serial.GetDocSerialNumber(Entity.ObjectType, parser);
                    if (serialResult.RecordCount == 1)
                    {
                        Entity.DocNum = serialResult.data.ToString();
                        var saveSerial = serial.SaveDocSerialNumber(parser, Entity.ObjectType, Entity.DocNum);
                    }
                    #endregion
                }
                var result = parser.Save(Entity);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                #region 完结
                if (method == emSaveMethod.Finish)
                {
                    bool successfully = true;
                    if (successfully)
                    {
                        #region 使用备用金
                        if (Entity.PaymentType == null) throw new Exception("请选择从哪个账户支付");
                        if (Entity.PaymentType == Enumerator.emPaymentType.OtherCash)
                        {
                            PettyCashOut(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser
                                        , (decimal)(Entity.Commiession == null ? 0 : Entity.Commiession)
                                        , Entity.Remarks);
                        }
                        #endregion
                        #region 回写需要付款的单据
                        foreach (CashLine line in Entity.CashLines)
                        {
                            switch (line.BaseType)
                            {
                                case "Reimbursement":
                                    var cri_Rei = new Criteria();
                                    var con_Rei = cri_Rei.Conditions.New();
                                    con_Rei.FieldName = "DocEntry";
                                    con_Rei.Operation = emOperateSymbol.EQUAL;
                                    con_Rei.ConditionValue = line.BaseEntry;
                                    con_Rei.Relationship = Relationship.AND;
                                    var res_Rei = parser.Search<Reimbursement>(cri_Rei);
                                    if (res_Rei.ResultFlag == false) throw new Exception(res_Rei.ResultMessage);
                                    var Rei = res_Rei.BusinessObjects.FirstOrDefault();
                                    if (Rei.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        int lineIndex = Entity.CashLines.IndexOf(line);
                                        throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                    }
                                    //Rei.ReimbursementType = (Enumerator.emReimbursementType)Entity.ReimbursementType;
                                    //Rei.ShareType = Entity.ShareType;
                                    Rei.PayType = Entity.PayType;
                                    Rei.PaymentType = Entity.PaymentType;
                                    Rei.VoucherNo = Entity.VoucherNo;
                                    Rei.PayDate = Entity.PayDate;
                                    Rei.BankCode = Entity.BankCode;
                                    Rei.BankAccount = Entity.BankAccount;
                                    Rei.CommiessionCurrency = Entity.CommiessionCurrency;
                                    if (Entity.CashLines.IndexOf(line) == 0)
                                    {
                                        Rei.Commiession = Entity.Commiession == null ? 0 : (decimal)Entity.Commiession;
                                    }
                                    Rei.Attachments = Entity.Attachments;
                                    Rei.PayDate = Entity.PayDate;
                                    Rei.BPCode = Entity.BPCode;
                                    Rei.Bank = Entity.Bank;
                                    Rei.AccountCode = Entity.AccountCode;
                                    Rei.AccountName = Entity.AccountName;
                                    Rei.Currency = Entity.Currency;
                                    Rei.PaymentType = Entity.PaymentType;

                                    Rei.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                    Rei.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    Rei.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                    Rei.FinalState = Enumerator.emFinalState.Finish;
                                    var saveRei = parser.Save<Reimbursement>(Rei);
                                    if (saveRei.ResultFlag == false) { throw new Exception("错误:" + saveRei.ResultMessage); }
                                    #region 有冲销借款，重新计算借款剩余情况
                                    if (Rei.IsRepaymentBorrow == Enumerator.emYesOrNo.Yes)
                                    {
                                        foreach (var item in Rei.ReimbursementRepaymentLines)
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
                                    if (Rei.IsRepaymentAccountsPayable == Enumerator.emYesOrNo.Yes)
                                    {
                                        foreach (var item in Rei.ReimbursementAccountsPayableLines)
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
                                    #region 有冲预付款，重新计算预付款剩余情况
                                    if (Rei.IsRepaymentPrepay == Enumerator.emYesOrNo.Yes)
                                    {
                                        foreach (var item in Rei.ReimbursementPrepaymentLines)
                                        {
                                            #region 预付款回写
                                            var pepreEntity = GetPePrePaymentInfo(item.BaseEntry, parser);
                                            pepreEntity.OpenCollAmount -= item.Amount;
                                            if (pepreEntity.OpenCollAmount < 0)
                                            {
                                                throw new Exception("本次冲销金额大于未清金额，请检查");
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
                                    #region 有收款，重新计算收款未清情况
                                    if (Rei.IsRepaymentCollect == Enumerator.emYesOrNo.Yes)
                                    {
                                        foreach (var item in Rei.ReimbursementCollectionLines)
                                        {
                                            #region 收款回写
                                            var collectEntity = GetCollectionInfo(item.BaseEntry, parser);
                                            collectEntity.OpenReiAmount -= item.Amount;
                                            if (collectEntity.OpenReiAmount < 0)
                                            {
                                                throw new Exception("本次冲销金额大于未清金额，请检查");
                                            }
                                            if (collectEntity.OpenReiAmount == 0)
                                            {
                                                collectEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                                collectEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                            }
                                            var _retSaveCollection = parser.Save<ICollection>(collectEntity);
                                            if (_retSaveCollection.ResultFlag == false) throw new Exception("错误:" + _retSaveCollection.ResultMessage);
                                            #endregion
                                        }
                                    }
                                    #endregion
                                    #region 有冲预收款，重新计算预收款剩余情况
                                    if (Rei.IsRepaymentReceive == Enumerator.emYesOrNo.Yes)
                                    {
                                        foreach (var item in Rei.ReimbursementAdvanceReceiveLines)
                                        {
                                            #region 预付款回写
                                            var advEntity = GetAdvanceReceiveInfo(item.BaseEntry, parser);
                                            advEntity.OpenAmount -= item.Amount;
                                            if (advEntity.OpenAmount < 0)
                                            {
                                                throw new Exception("本次冲销金额大于未清金额，请检查");
                                            }
                                            if (advEntity.OpenAmount == 0)
                                            {
                                                advEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                                advEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                            }
                                            var _retSaveAdvanceReceive = parser.Save<IAdvanceReceive>(advEntity);
                                            if (_retSaveAdvanceReceive.ResultFlag == false) throw new Exception("错误:" + _retSaveAdvanceReceive.ResultMessage);
                                            #endregion
                                        }
                                    }
                                    #endregion
                                    //回写对应申请单据
                                    var crii = new Criteria();
                                    var coni = crii.Conditions.New();
                                    coni.FieldName = "DocEntry";
                                    coni.Operation = emOperateSymbol.EQUAL;
                                    coni.ConditionValue = Rei.BaseEntry;
                                    coni.Relationship = Relationship.AND;
                                    var resi = parser.Search<IReimbursementRequest>(crii);
                                    if (resi.ResultFlag == false) throw new Exception(resi.ResultMessage);
                                    var Reii = resi.BusinessObjects.FirstOrDefault();
                                    Reii.Attachments = Rei.Attachments;
                                    Reii.FinalState = Enumerator.emFinalState.Finish;
                                    Reii.PayDate = Rei.PayDate;
                                    Reii.InvDate = Rei.InvDate;
                                    var secResult = parser.Save<IReimbursementRequest>(Reii);
                                    if (secResult.ResultFlag == false) { throw new Exception("错误:" + secResult.ResultMessage); }
                                    break;
                                case "BusinessTravel":
                                    var cri_BT = new Criteria();
                                    var con_BT = cri_BT.Conditions.New();
                                    con_BT.FieldName = "DocEntry";
                                    con_BT.Operation = emOperateSymbol.EQUAL;
                                    con_BT.ConditionValue = line.BaseEntry;
                                    con_BT.Relationship = Relationship.AND;
                                    var res_BT = parser.Search<BusinessTravel>(cri_BT);
                                    if (res_BT.ResultFlag == false) throw new Exception(res_BT.ResultMessage);
                                    var BT = res_BT.BusinessObjects.FirstOrDefault();
                                    if (BT.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        int lineIndex = Entity.CashLines.IndexOf(line);
                                        throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                    }
                                    //BT.ReimbursementType = (Enumerator.emReimbursementType)Entity.ReimbursementType;
                                    //BT.ShareType = Entity.ShareType;
                                    BT.PayType = Entity.PayType;
                                    BT.PaymentType = Entity.PaymentType;
                                    BT.VoucherNo = Entity.VoucherNo;
                                    BT.PayDate = Entity.PayDate;
                                    BT.BankCode = Entity.BankCode;
                                    BT.BankAccount = Entity.BankAccount;
                                    BT.CommiessionCurrency = Entity.CommiessionCurrency;
                                    if (Entity.CashLines.IndexOf(line) == 0)
                                    {
                                        BT.Commiession = Entity.Commiession == null ? 0 : (decimal)Entity.Commiession;
                                    }
                                    BT.Attachments = Entity.Attachments;
                                    BT.PayDate = Entity.PayDate;
                                    BT.Bank = Entity.Bank;
                                    BT.AccountCode = Entity.AccountCode;
                                    BT.AccountName = Entity.AccountName;
                                    BT.Currency = Entity.Currency;
                                    BT.PaymentType = Entity.PaymentType;

                                    BT.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                    BT.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    BT.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                    BT.FinalState = Enumerator.emFinalState.Finish;

                                    #region 有冲销应付款，重新计算应付余额情况
                                    if (BT.IsRepaymentAccountsPayable == Enumerator.emYesOrNo.Yes)
                                    {
                                        foreach (var item in BT.BusinessTravelAccountsPayableLines)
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
                                    var saveBT = parser.Save<BusinessTravel>(BT);
                                    if (saveBT.ResultFlag == false) { throw new Exception("错误:" + saveBT.ResultMessage); }
                                    //回写对应申请单据
                                    var criBT = new Criteria();
                                    var conBT = criBT.Conditions.New();
                                    conBT.FieldName = "DocEntry";
                                    conBT.Operation = emOperateSymbol.EQUAL;
                                    conBT.ConditionValue = BT.BaseEntry;
                                    conBT.Relationship = Relationship.AND;
                                    var resBT = parser.Search<IBusinessTravelRequest>(criBT);
                                    if (resBT.ResultFlag == false) throw new Exception(resBT.ResultMessage);
                                    var resBTi = resBT.BusinessObjects.FirstOrDefault();
                                    resBTi.Attachments = BT.Attachments;
                                    resBTi.FinalState = Enumerator.emFinalState.Finish;
                                    resBTi.PayDate = BT.PayDate;
                                    var secResultBT = parser.Save<IBusinessTravelRequest>(resBTi);
                                    if (secResultBT.ResultFlag == false) { throw new Exception("错误:" + secResultBT.ResultMessage); }
                                    break;
                                case "Borrow":
                                    var cri_Bor = new Criteria();
                                    var con_Bor = cri_Bor.Conditions.New();
                                    con_Bor.FieldName = "DocEntry";
                                    con_Bor.Operation = emOperateSymbol.EQUAL;
                                    con_Bor.ConditionValue = line.BaseEntry;
                                    con_Bor.Relationship = Relationship.AND;
                                    var res_Bor = parser.Search<Borrow>(cri_Bor);
                                    if (res_Bor.ResultFlag == false) throw new Exception(res_Bor.ResultMessage);
                                    var Bor = res_Bor.BusinessObjects.FirstOrDefault();
                                    if (Bor.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        int lineIndex = Entity.CashLines.IndexOf(line);
                                        throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                    }
                                    Bor.PayType = Entity.PayType;
                                    Bor.PaymentType = Entity.PaymentType;
                                    Bor.VoucherNo = Entity.VoucherNo;
                                    Bor.PayDate = Entity.PayDate;
                                    Bor.BankCode = Entity.BankCode;
                                    Bor.BankAccount = Entity.BankAccount;
                                    Bor.CommiessionCurrency = Entity.CommiessionCurrency;
                                    Bor.OpenAmount = Bor.Amount;//待还金额赋值
                                    if (Entity.CashLines.IndexOf(line) == 0)
                                    {
                                        Bor.Commiession = Entity.Commiession == null ? 0 : (decimal)Entity.Commiession;
                                    }
                                    Bor.Attachments = Entity.Attachments;
                                    Bor.PayDate = Entity.PayDate;
                                    Bor.PaymentType = Entity.PaymentType;

                                    Bor.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                    Bor.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    Bor.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                    Bor.FinalState = Enumerator.emFinalState.Finish;
                                    var saveBor = parser.Save<Borrow>(Bor);
                                    if (saveBor.ResultFlag == false) { throw new Exception("错误:" + saveBor.ResultMessage); }
                                    //回写对应申请单据
                                    var criBor = new Criteria();
                                    var conBor = criBor.Conditions.New();
                                    conBor.FieldName = "DocEntry";
                                    conBor.Operation = emOperateSymbol.EQUAL;
                                    conBor.ConditionValue = Bor.BaseEntry;
                                    conBor.Relationship = Relationship.AND;
                                    var resBor = parser.Search<IBorrowRequest>(criBor);
                                    if (resBor.ResultFlag == false) throw new Exception(resBor.ResultMessage);
                                    var ReiBor = resBor.BusinessObjects.FirstOrDefault();
                                    ReiBor.Attachments = Bor.Attachments;
                                    ReiBor.FinalState = Enumerator.emFinalState.Finish;
                                    ReiBor.PayDate = Bor.PayDate;
                                    var secResultbor = parser.Save<IBorrowRequest>(ReiBor);
                                    if (secResultbor.ResultFlag == false) { throw new Exception("错误:" + secResultbor.ResultMessage); }
                                    break;
                                case "Payment":
                                    var cri_Pay = new Criteria();
                                    var con_Pay = cri_Pay.Conditions.New();
                                    con_Pay.FieldName = "DocEntry";
                                    con_Pay.Operation = emOperateSymbol.EQUAL;
                                    con_Pay.ConditionValue = line.BaseEntry;
                                    con_Pay.Relationship = Relationship.AND;
                                    var res_Pay = parser.Search<Payment>(cri_Pay);
                                    if (res_Pay.ResultFlag == false) throw new Exception(res_Pay.ResultMessage);
                                    var Pay = res_Pay.BusinessObjects.FirstOrDefault();
                                    if (Pay.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        int lineIndex = Entity.CashLines.IndexOf(line);
                                        throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                    }
                                    //Pay.ReimbursementType = (Enumerator.emReimbursementType)Entity.ReimbursementType;
                                    //Pay.ShareType = Entity.ShareType;
                                    Pay.PayType = Entity.PayType;
                                    Pay.PaymentType = Entity.PaymentType;
                                    Pay.VoucherNo = Entity.VoucherNo;
                                    Pay.PayDate = Entity.PayDate;
                                    Pay.BankCode = Entity.BankCode;
                                    Pay.BankAccount = Entity.BankAccount;
                                    Pay.CommiessionCurrency = Entity.CommiessionCurrency;
                                    if (Entity.CashLines.IndexOf(line) == 0)
                                    {
                                        Pay.Commiession = Entity.Commiession == null ? 0 : (decimal)Entity.Commiession;
                                    }
                                    Pay.Attachments = Entity.Attachments;
                                    Pay.PayDate = Entity.PayDate;
                                    Pay.BPCode = Entity.BPCode;
                                    Pay.Bank = Entity.Bank;
                                    Pay.AccountCode = Entity.AccountCode;
                                    Pay.AccountName = Entity.AccountName;
                                    Pay.Currency = Entity.Currency;
                                    Pay.PaymentType = Entity.PaymentType;

                                    Pay.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                    Pay.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    Pay.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                    Pay.FinalState = Enumerator.emFinalState.Finish;
                                    #region 有冲销应付款，重新计算应付余额情况
                                    if (Pay.IsRepaymentAccountsPayable == Enumerator.emYesOrNo.Yes)
                                    {
                                        foreach (var item in Pay.PaymentAccountsPayableLines)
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
                                    var savePay = parser.Save<Payment>(Pay);
                                    if (savePay.ResultFlag == false) { throw new Exception("错误:" + savePay.ResultMessage); }
                                    //回写对应申请单据
                                    var criP = new Criteria();
                                    var conP = criP.Conditions.New();
                                    conP.FieldName = "DocEntry";
                                    conP.Operation = emOperateSymbol.EQUAL;
                                    conP.ConditionValue = Pay.BaseEntry;
                                    conP.Relationship = Relationship.AND;
                                    var resP = parser.Search<IPaymentRequest>(criP);
                                    if (resP.ResultFlag == false) throw new Exception(resP.ResultMessage);
                                    var ReiP = resP.BusinessObjects.FirstOrDefault();
                                    ReiP.Attachments = Pay.Attachments;
                                    ReiP.FinalState = Enumerator.emFinalState.Finish;
                                    ReiP.PayDate = Pay.PayDate;
                                    var secResultPay = parser.Save<IPaymentRequest>(ReiP);
                                    if (secResultPay.ResultFlag == false) { throw new Exception("错误:" + secResultPay.ResultMessage); }
                                    //如果记账公司和收款公司属于内部公司，收款公司无需再申请收款，直接自动生成收款单
                                    var receResult = AutoReceipt(Pay, currentUserId, parser);
                                    if (receResult.RecordCount < 0) throw new Exception(receResult.data.ToString());
                                    break;
                                case "PePrePayment":
                                    var cri_Pep = new Criteria();
                                    var con_Pep = cri_Pep.Conditions.New();
                                    con_Pep.FieldName = "DocEntry";
                                    con_Pep.Operation = emOperateSymbol.EQUAL;
                                    con_Pep.ConditionValue = line.BaseEntry;
                                    con_Pep.Relationship = Relationship.AND;
                                    var res_Pep = parser.Search<PePrePayment>(cri_Pep);
                                    if (res_Pep.ResultFlag == false) throw new Exception(res_Pep.ResultMessage);
                                    var Pepre = res_Pep.BusinessObjects.FirstOrDefault();
                                    if (Pepre.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        int lineIndex = Entity.CashLines.IndexOf(line);
                                        throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                    }
                                    //Pay.ReimbursementType = (Enumerator.emReimbursementType)Entity.ReimbursementType;
                                    //Pay.ShareType = Entity.ShareType;
                                    Pepre.PayType = Entity.PayType;
                                    Pepre.PaymentType = Entity.PaymentType;
                                    Pepre.VoucherNo = Entity.VoucherNo;
                                    Pepre.PayDate = Entity.PayDate;
                                    Pepre.BankCode = Entity.BankCode;
                                    Pepre.BankAccount = Entity.BankAccount;
                                    Pepre.CommiessionCurrency = Entity.CommiessionCurrency;
                                    if (Entity.CashLines.IndexOf(line) == 0)
                                    {
                                        Pepre.Commiession = Entity.Commiession == null ? 0 : (decimal)Entity.Commiession;
                                    }
                                    Pepre.Attachments = Entity.Attachments;
                                    Pepre.PayDate = Entity.PayDate;
                                    Pepre.BPCode = Entity.BPCode;
                                    Pepre.Bank = Entity.Bank;
                                    Pepre.AccountCode = Entity.AccountCode;
                                    Pepre.AccountName = Entity.AccountName;
                                    Pepre.Currency = Entity.Currency;
                                    Pepre.PaymentType = Entity.PaymentType;

                                    Pepre.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                    Pepre.OpenAmount -= line.Amount;
                                    if (Pepre.OpenAmount <= 0)
                                    {
                                        if (Pepre.OpenAmount < 0)
                                        {
                                            throw new Exception($"预付款【{Pepre.DocNum}】属于的金额过大，未清金额小于0");
                                        }
                                        Pepre.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                        Pepre.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                        Pepre.WriteOffStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;//已完结未核销.核销状态变为未清
                                        Pepre.FinalState = Enumerator.emFinalState.Finish;
                                    }
                                    #region 有冲销应付款，重新计算应付余额情况
                                    if (Pepre.IsRepaymentAccountsPayable == Enumerator.emYesOrNo.Yes)
                                    {
                                        foreach (var item in Pepre.PePrePaymentAccountsPayableLines)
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
                                    var savePepre = parser.Save<PePrePayment>(Pepre);
                                    if (savePepre.ResultFlag == false) { throw new Exception("错误:" + savePepre.ResultMessage); }
                                    //回写对应申请单据
                                    var criPepre = new Criteria();
                                    var conPepre = criPepre.Conditions.New();
                                    conPepre.FieldName = "DocEntry";
                                    conPepre.Operation = emOperateSymbol.EQUAL;
                                    conPepre.ConditionValue = Pepre.BaseEntry;
                                    conPepre.Relationship = Relationship.AND;
                                    var resPepre = parser.Search<IPePrePaymentRequest>(criPepre);
                                    if (resPepre.ResultFlag == false) throw new Exception(resPepre.ResultMessage);
                                    var ReiPepre = resPepre.BusinessObjects.FirstOrDefault();
                                    ReiPepre.Attachments = Pepre.Attachments;
                                    ReiPepre.FinalState = Enumerator.emFinalState.Finish;
                                    ReiPepre.PayDate = Pepre.PayDate;
                                    var secResultPepre = parser.Save<IPePrePaymentRequest>(ReiPepre);
                                    if (secResultPepre.ResultFlag == false) { throw new Exception("错误:" + secResultPepre.ResultMessage); }
                                    ////如果记账公司和收款公司属于内部公司，收款公司无需再申请收款，直接自动生成收款单
                                    //var PePreResult = AutoReceipt(Pepre, currentUserId, parser);
                                    //if (PePreResult.RecordCount < 0) throw new Exception(PePreResult.data.ToString());
                                    break;
                                case "PurchasePayment":
                                    var cri_Pur = new Criteria();
                                    var con_Pur = cri_Pur.Conditions.New();
                                    con_Pur.FieldName = "DocEntry";
                                    con_Pur.Operation = emOperateSymbol.EQUAL;
                                    con_Pur.ConditionValue = line.BaseEntry;
                                    con_Pur.Relationship = Relationship.AND;
                                    var res_Pur = parser.Search<PurchasePayment>(cri_Pur);
                                    if (res_Pur.ResultFlag == false) throw new Exception(res_Pur.ResultMessage);
                                    var Pur = res_Pur.BusinessObjects.FirstOrDefault();
                                    if (Pur.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        int lineIndex = Entity.CashLines.IndexOf(line);
                                        throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                    }
                                    Pur.PayType = Entity.PayType;
                                    Pur.PaymentType = Entity.PaymentType;
                                    Pur.VoucherNo = Entity.VoucherNo;
                                    Pur.PayDate = Entity.PayDate;
                                    Pur.BankCode = Entity.BankCode;
                                    Pur.BankAccount = Entity.BankAccount;
                                    Pur.CommiessionCurrency = Entity.CommiessionCurrency;
                                    if (Entity.CashLines.IndexOf(line) == 0)
                                    {
                                        Pur.Commiession = Entity.Commiession == null ? 0 : (decimal)Entity.Commiession;
                                    }
                                    Pur.Attachments = Entity.Attachments;
                                    Pur.PayDate = Entity.PayDate;
                                    Pur.BPCode = Entity.BPCode;
                                    Pur.Bank = Entity.Bank;
                                    Pur.AccountCode = Entity.AccountCode;
                                    Pur.AccountName = Entity.AccountName;
                                    Pur.Currency = Entity.Currency;
                                    Pur.PaymentType = Entity.PaymentType;

                                    Pur.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                    Pur.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    Pur.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                    Pur.FinalState = Enumerator.emFinalState.Finish;
                                    var savePur = parser.Save<PurchasePayment>(Pur);
                                    if (savePur.ResultFlag == false) { throw new Exception("错误:" + savePur.ResultMessage); }
                                    //生成资产卡片
                                    foreach (var item in Pur.PurchasePaymentLines) {
                                        var newObj = new FixedAssets();
                                        newObj.Activated = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                        newObj.AssetCode = item.ItemCode;
                                        newObj.AssetName = item.ItemName;
                                        newObj.Qty = item.Qty;
                                        newObj.APC = (decimal)item.AmountBeforeVat;//原值=不含税总额
                                        newObj.SalvageVal = Math.Round((decimal)item.AmountBeforeVat * 5 / 100,2);//残值 = 原值 * 0.05
                                        newObj.OrDpAcc = newObj.APC - newObj.SalvageVal;
                                        newObj.CreatorId = Pur.CreatorId;
                                        newObj.CreateDate = new DateTime();
                                        newObj.CompanyId = Pur.CompanyId;
                                        newObj.InvCompanyId = Pur.InvCompanyId;
                                        var resFix = parser.Save<IFixedAssets>(newObj);
                                        if (resFix.ResultFlag == false) throw new Exception(resFix.ResultMessage);
                                    }

                                    //回写对应申请单据
                                    var criPur = new Criteria();
                                    var conPur = criPur.Conditions.New();
                                    conPur.FieldName = "DocEntry";
                                    conPur.Operation = emOperateSymbol.EQUAL;
                                    conPur.ConditionValue = Pur.BaseEntry;
                                    conPur.Relationship = Relationship.AND;
                                    var resPur = parser.Search<IPurchaseOrder>(criPur);
                                    if (resPur.ResultFlag == false) throw new Exception(resPur.ResultMessage);
                                    var ReiPur = resPur.BusinessObjects.FirstOrDefault();
                                    ReiPur.Attachments = Pur.Attachments;
                                    ReiPur.FinalState = Enumerator.emFinalState.Finish;
                                    ReiPur.PayDate = Pur.PayDate;
                                    var secResultPur = parser.Save<IPurchaseOrder>(ReiPur);
                                    if (secResultPur.ResultFlag == false) { throw new Exception("错误:" + secResultPur.ResultMessage); }
                                    break;
                            }
                        }
                    }
                    #endregion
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
                data = Entity
            };
        }

        /// <summary>
        /// 财务手动作废付款跟财资系统的关联，错付或信息错误，再次提交付款审批
        /// </summary>
        /// <param name="DocEntry"></param>
        /// <returns></returns>
        public WebApiResponse CancelNbCash(int DocEntry, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();

                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = DocEntry;
                var resPayment = parser.Search<Cash>(cri);
                if (resPayment.ResultFlag == false) throw new Exception(resPayment.ResultMessage);
                var modelPayment = resPayment.BusinessObjects.FirstOrDefault();

                var bankInfoResult = getNbBank(modelPayment, parser);
                if (bankInfoResult.Where(key => key.Code == modelPayment.BankCode).Count() > 0)
                {
                    var bankResult = MagicBox.BankLRP.Nb.querySingleTransferResult("b51b1942-087e-4b80-9bf6-f8a7ee9ed9d1", new MagicBox.BankLRP.Nb.querySingleTransferResultRef
                    {
                        custId = "9000222922",
                        serialNo = modelPayment.BankSerialNo
                    });

                    if (bankResult.Data.transferDtl.status == "-3" || bankResult.Data.transferDtl.status == "2")
                    {
                        modelPayment.BankSerialNo = "";
                        modelPayment.PayCount += 1;
                        var resSave = Save(modelPayment, CurrentUserId, parser);
                        if (resSave.RecordCount != 1) { throw (new Exception(resSave.data.ToString())); }
                        parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                        return resSave;
                    }
                    else
                    {
                        return new WebApiResponse
                        {
                            RecordCount = 0,
                            data = "财资系统中单据状态不是【审批打回，交易关闭】或【交易失败】，不能取消付款"
                        };
                    }

                }
                else
                {
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                    return new WebApiResponse
                    {
                        data = "不是宁波银行",
                        RecordCount = 0
                    };
                }

            }
            catch (Exception)
            {
                return new WebApiResponse();
            }

        }

        /// <summary>
        /// 银行付款
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="parser"></param>
        /// <returns></returns>
        public WebApiResponse BankPayment(Cash Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();

            try
            {
                parser.BeginTransaction();
                /*
                 *  1、判断银行是否是宁波银行
                 *  2、调用银行支付接口，实现自动付款功能
                 *  vincent by 2021-04-13 23:43
                 */
                var bankInfoResult = getNbBank(Entity, parser);
                if (bankInfoResult.Where(key => key.Code == Entity.BankCode).Count() > 0)
                {
                    #region 判断宁波银行的同行跨行是否填写
                    if (Entity.difBank.Equals("Company"))
                    {
                        if (Entity.difBank == null)
                        {
                            throw new Exception("请选择同行还是跨行");
                        }
                    }
                    #endregion

                    var serialNo = DateTime.Now.ToString("yyyyMMdd") + Entity.DocEntry.ToString("D8") + Entity.PayCount.ToString("D2");//交易流水号 日期+单号+付款次数
                                                                                                                                       //var serialNo = DateTime.Now.ToString("yyyyMMdd") + Entity.DocEntry.ToString("D8");//交易流水号
                    var bankFinanceCode = bankInfoResult.FirstOrDefault().BankFinanceCode;//客户号
                    var corpCode = bankInfoResult.FirstOrDefault().BankCorpCode;//客户代码
                    #region 跟据记账公司判断是嘉恒翔财资还是海翔财资
                    var criAC = new Criteria();
                    var conAC = criAC.Conditions.New();
                    conAC.FieldName = "ACCode";
                    conAC.Operation = emOperateSymbol.EQUAL;
                    conAC.ConditionValue = Entity.InvCompanyId;
                    conAC.Relationship = Relationship.AND;
                    var resAC = parser.Search<AccountingCompany>(criAC);
                    if (resAC.ResultFlag == false) throw new Exception(resAC.ResultMessage);
                    var ReiAC = resAC.BusinessObjects.FirstOrDefault();
                    #endregion

                    //var transferEntry = new MagicBox.Bank.Nb.singleTransferRef();
                    var transferEntryLRP = new MagicBox.BankLRP.Nb.singleTransferRef();
                    if (ReiAC.PaySystem == Enumerator.emPaySystem.HX)
                    {
                        Logger.Writer("是海翔财资系统：PaySystem" + ReiAC.PaySystem);
                        var appKeyHX = "b51b1942-087e-4b80-9bf6-f8a7ee9ed9d1";//海翔appkey
                        transferEntryLRP.custId = bankFinanceCode;//必须为财资系统十位集团客户号
                        transferEntryLRP.serialNo = serialNo;//交易流水号
                        transferEntryLRP.corpCode = corpCode;//单位code
                        transferEntryLRP.payAcc = Entity.BankAccount;// "77010122000031318";//付款账号
                        transferEntryLRP.rcvAcc = Entity.AccountCode;// "6223160014441539";//收款账号
                        transferEntryLRP.rcvName = Entity.AccountName;// "石佛寺";//收款账号

                        #region 用途
                        if (!String.IsNullOrEmpty(Entity.Remarks))//付款单有备注 按备注来
                        {
                            transferEntryLRP.purpose = Entity.Remarks.Replace("\n", "").Replace("\r", "");//用途
                            transferEntryLRP.remark = Entity.Remarks.Replace("\n", "").Replace("\r", ""); //备注
                        }
                        else
                        {


                            string Invs = "";
                            string InvItems = "";
                            string reimTypeName = "";//费用名称

                            foreach (var item in Entity.CashLines)
                            {
                                int count = 0;
                                if (Entity.CashLines.IndexOf(item) == 0)
                                {
                                    switch (item.BaseType)
                                    {
                                        case "Reimbursement":
                                            var cri_Rei = new Criteria();
                                            var con_Rei = cri_Rei.Conditions.New();
                                            con_Rei.FieldName = "DocEntry";
                                            con_Rei.Operation = emOperateSymbol.EQUAL;
                                            con_Rei.ConditionValue = item.BaseEntry;
                                            con_Rei.Relationship = Relationship.AND;
                                            var res_Rei = parser.Search<Reimbursement>(cri_Rei);
                                            if (res_Rei.ResultFlag == false) throw new Exception(res_Rei.ResultMessage);
                                            var Rei = res_Rei.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var iteml in Rei.ReimbursementLines)
                                            {
                                                if (Rei.ReimbursementLines.IndexOf(iteml) == 0)
                                                { //取第一行的费用名称赋值
                                                    reimTypeName = iteml.ReimbursementTypeName;
                                                }
                                                if (count < 6)
                                                {
                                                    if (iteml.InvoiceNo != null)
                                                    {
                                                        if (iteml.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += iteml.InvoiceNo.Substring(iteml.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {
                                                            Invs += iteml.InvoiceNo + ",";
                                                        }

                                                    }
                                                    InvItems = Entity.CostTypeName;
                                                }
                                                count++;
                                            }
                                            break;
                                        case "BusinessTravel":
                                            var cri_bt = new Criteria();
                                            var con_bt = cri_bt.Conditions.New();
                                            con_bt.FieldName = "DocEntry";
                                            con_bt.Operation = emOperateSymbol.EQUAL;
                                            con_bt.ConditionValue = item.BaseEntry;
                                            con_bt.Relationship = Relationship.AND;
                                            var res_bt = parser.Search<BusinessTravel>(cri_bt);
                                            if (res_bt.ResultFlag == false) throw new Exception(res_bt.ResultMessage);
                                            var Reibt = res_bt.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var itembt in Reibt.BusinessTravelLines)
                                            {
                                                if (Reibt.BusinessTravelLines.IndexOf(itembt) == 0)
                                                { //取第一行的费用名称赋值
                                                    reimTypeName = itembt.ReimbursementTypeName;
                                                }
                                                if (count < 6)
                                                {
                                                    if (itembt.InvoiceNo != null)
                                                    {
                                                        if (itembt.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += itembt.InvoiceNo.Substring(itembt.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {
                                                            Invs += itembt.InvoiceNo + ",";
                                                        }
                                                    }
                                                    InvItems = Entity.CostTypeName;
                                                }
                                                count++;
                                            }
                                            break;
                                        case "Payment":
                                            var cri_p = new Criteria();
                                            var con_p = cri_p.Conditions.New();
                                            con_p.FieldName = "DocEntry";
                                            con_p.Operation = emOperateSymbol.EQUAL;
                                            con_p.ConditionValue = item.BaseEntry;
                                            con_p.Relationship = Relationship.AND;
                                            var res_p = parser.Search<Payment>(cri_p);
                                            if (res_p.ResultFlag == false) throw new Exception(res_p.ResultMessage);
                                            var Reip = res_p.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var itemp in Reip.PaymentDetailLines)
                                            {
                                                if (Reip.PaymentDetailLines.IndexOf(itemp) == 0)
                                                { //取第一行的费用名称赋值
                                                    reimTypeName = itemp.ReimbursementTypeName;
                                                }
                                                if (count < 6)
                                                {
                                                    if (itemp.InvoiceNo != null)
                                                    {
                                                        if (itemp.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += itemp.InvoiceNo.Substring(itemp.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {
                                                            Invs += itemp.InvoiceNo + ",";
                                                        }

                                                    }
                                                    InvItems = Entity.CostTypeName;
                                                }
                                                count++;
                                            }
                                            break;
                                    }

                                }
                                else
                                {
                                    switch (item.BaseType)
                                    {
                                        case "Reimbursement":
                                            var cri_Rei = new Criteria();
                                            var con_Rei = cri_Rei.Conditions.New();
                                            con_Rei.FieldName = "DocEntry";
                                            con_Rei.Operation = emOperateSymbol.EQUAL;
                                            con_Rei.ConditionValue = item.BaseEntry;
                                            con_Rei.Relationship = Relationship.AND;
                                            var res_Rei = parser.Search<Reimbursement>(cri_Rei);
                                            if (res_Rei.ResultFlag == false) throw new Exception(res_Rei.ResultMessage);
                                            var Rei = res_Rei.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var iteml in Rei.ReimbursementLines)
                                            {
                                                if (count < 6)
                                                {
                                                    if (iteml.InvoiceNo != null)
                                                    {
                                                        if (iteml.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += iteml.InvoiceNo.Substring(iteml.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {
                                                            Invs += iteml.InvoiceNo + ",";
                                                        }

                                                    }
                                                }
                                                count++;
                                            }
                                            break;
                                        case "BusinessTravel":
                                            var cri_bt = new Criteria();
                                            var con_bt = cri_bt.Conditions.New();
                                            con_bt.FieldName = "DocEntry";
                                            con_bt.Operation = emOperateSymbol.EQUAL;
                                            con_bt.ConditionValue = item.BaseEntry;
                                            con_bt.Relationship = Relationship.AND;
                                            var res_bt = parser.Search<BusinessTravel>(cri_bt);
                                            if (res_bt.ResultFlag == false) throw new Exception(res_bt.ResultMessage);
                                            var Reibt = res_bt.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var itembt in Reibt.BusinessTravelLines)
                                            {
                                                if (count < 6)
                                                {
                                                    if (itembt.InvoiceNo != null)
                                                    {
                                                        if (itembt.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += itembt.InvoiceNo.Substring(itembt.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {
                                                            Invs += itembt.InvoiceNo + ",";
                                                        }
                                                        //Invs += itembt.InvoiceNo.Substring(itembt.InvoiceNo.Length - 2) + ",";
                                                    }

                                                }
                                                count++;
                                            }
                                            break;
                                        case "Payment":
                                            var cri_p = new Criteria();
                                            var con_p = cri_p.Conditions.New();
                                            con_p.FieldName = "DocEntry";
                                            con_p.Operation = emOperateSymbol.EQUAL;
                                            con_p.ConditionValue = item.BaseEntry;
                                            con_p.Relationship = Relationship.AND;
                                            var res_p = parser.Search<Payment>(cri_p);
                                            if (res_p.ResultFlag == false) throw new Exception(res_p.ResultMessage);
                                            var Reip = res_p.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var itemp in Reip.PaymentDetailLines)
                                            {
                                                if (count < 6)
                                                {
                                                    if (itemp.InvoiceNo != null)
                                                    {
                                                        if (itemp.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += itemp.InvoiceNo.Substring(itemp.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {

                                                        }
                                                        //Invs += itemp.InvoiceNo.Substring(itemp.InvoiceNo.Length - 2) + ",";
                                                    }

                                                }
                                                count++;
                                            }
                                            break;
                                    }
                                }
                            }
                            if (Entity.RecAccType == Enumerator.emRecAccType.Person)
                            {  //对私业务
                                reimTypeName = "报销" + reimTypeName;
                            }
                            if (String.IsNullOrEmpty(Invs))//也可能没有发票
                            {
                                string remark = Entity.DocNum + "；" + reimTypeName;
                                transferEntryLRP.remark = remark;
                                transferEntryLRP.purpose = remark;//用途
                            }
                            else
                            {
                                Invs = Invs.Remove(Invs.Length - 1);
                                string remark = Entity.DocNum + "；" + Invs + "；" + InvItems + "；" + reimTypeName;
                                transferEntryLRP.remark = remark;
                                transferEntryLRP.purpose = remark;//用途
                            }
                        }
                        #endregion

                        if (Entity.RecAccType == Enumerator.emRecAccType.Company)
                        {
                            //对公业务
                            transferEntryLRP.rcvBankName = Entity.Bank;// "宁波银行股份有限公司";//收款账号
                            transferEntryLRP.rcvBankNo = null;//收款账号
                            transferEntryLRP.isForIndividual = "0";//对公对私标识;1 对私 0 对公
                                                                   //对公的 付款单单据编号； 发票号码1，发票号码2；发票项目名称
                        }
                        else
                        {
                            transferEntryLRP.isForIndividual = "1";//对公对私标识;1 对私 0 对公
                        }


                        transferEntryLRP.amt = Entity.Amount;//金额
                        #region /////获取用途
                        //var purpose = new List<string>();
                        //foreach (var line in Entity.CashLines)
                        //{
                        //    var cri_v = new Criteria();
                        //    var con_v = cri_v.Conditions.New();
                        //    con_v.FieldName = "DocEntry";
                        //    con_v.Operation = emOperateSymbol.EQUAL;
                        //    con_v.ConditionValue = Entity.DocEntry;
                        //    con_v.Relationship = Relationship.AND;
                        //    con_v = cri_v.Conditions.New();
                        //    con_v.FieldName = "LineNum";
                        //    con_v.Operation = emOperateSymbol.EQUAL;
                        //    con_v.ConditionValue = line.LineNum;
                        //    var result_v = parser.Search<IV_CashLine>(cri_v);
                        //    if (result_v.ResultFlag == false) throw new Exception(result_v.ResultMessage);
                        //    var value = result_v.BusinessObjects.FirstOrDefault().ReimbursementTypeName;
                        //    if (purpose.Contains(value) == false) purpose.Add(value);
                        //}
                        //transferEntry.purpose = purpose.ToJson().Replace("\"", "").Replace("[", "").Replace("]", "");//用途
                        //transferEntry.remark = Entity.OtherTip.Replace("\n", "").Replace("\r", "");

                        #endregion
                        transferEntryLRP.difBank = Entity.difBank == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes ? "1" : "0";//是否同行转账??????????????????????????????????
                        transferEntryLRP.areaSign = "1";//同城异地标识(付款账户是宁波银行的不无要求，其他行的手续费会不一样。)
                        transferEntryLRP.isSubscribe = null;//是否预约支付
                        transferEntryLRP.wishPayTime = null;//预约转账时间
                        transferEntryLRP.isTellRcv = null;//是否短信通知收款人
                        transferEntryLRP.rcvMobile = null;//收款方手机号
                        transferEntryLRP.subaAccountSerial = null; //子户序号

                        if (transferEntryLRP.custId == null || transferEntryLRP.custId == "")
                        {
                            throw new Exception("财资系统十位集团客户号不能为空，请检查");
                        }
                        else if (transferEntryLRP.corpCode == null || transferEntryLRP.corpCode == "")
                        {
                            throw new Exception("银行财资单位代码不能为空，请检查");
                        }
                        else
                        {
                            var bankResult = MagicBox.BankLRP.Nb.singleTransfer(appKeyHX, transferEntryLRP);
                            if (bankResult != null && bankResult.Head.Txn_Rsp_Cd_Dsc == "000000" && bankResult.Data.retCode == "0000")
                            {
                                //回写银行交易流水号
                                Entity.BankSerialNo = serialNo;
                                var result_c = parser.Save(Entity);
                                if (result_c.ResultFlag == false) throw new Exception(result_c.ResultMessage);
                            }
                            else
                            {
                                if (bankResult == null)
                                {
                                    throw new Exception("调用宁波银行海翔财资接口无任何反馈，请联系管理员");
                                }
                                else
                                {
                                    throw new Exception("海翔财资  银行处理错误\r\n交易描述：" + bankResult.Head.Txn_Rsp_Inf + " \r\n 错误描述：" + bankResult.Data.retMsg);
                                }
                            }
                        }

                    }
                    else if (ReiAC.PaySystem == Enumerator.emPaySystem.JHX)
                    {
                        Logger.Writer("是嘉恒翔财资系统：PaySystem" + ReiAC.PaySystem);
                        var appKeyJHX = "dc0bec7b-4ad3-4673-8393-57c2bbca48b6";//嘉恒翔appkey
                        transferEntryLRP.custId = bankFinanceCode;//必须为财资系统十位集团客户号
                        transferEntryLRP.serialNo = serialNo;//交易流水号
                        transferEntryLRP.corpCode = corpCode;//单位code
                        transferEntryLRP.payAcc = Entity.BankAccount;// "77010122000031318";//付款账号
                        transferEntryLRP.rcvAcc = Entity.AccountCode;// "6223160014441539";//收款账号
                        transferEntryLRP.rcvName = Entity.AccountName;// "石佛寺";//收款账号

                        #region 用途
                        if (!String.IsNullOrEmpty(Entity.Remarks))//付款单有备注 按备注来
                        {
                            transferEntryLRP.purpose = Entity.Remarks.Replace("\n", "").Replace("\r", "");//用途
                            transferEntryLRP.remark = Entity.Remarks.Replace("\n", "").Replace("\r", ""); //备注
                        }
                        else
                        {


                            string Invs = "";
                            string InvItems = "";
                            string reimTypeName = "";//费用名称

                            foreach (var item in Entity.CashLines)
                            {
                                int count = 0;
                                if (Entity.CashLines.IndexOf(item) == 0)
                                {
                                    switch (item.BaseType)
                                    {
                                        case "Reimbursement":
                                            var cri_Rei = new Criteria();
                                            var con_Rei = cri_Rei.Conditions.New();
                                            con_Rei.FieldName = "DocEntry";
                                            con_Rei.Operation = emOperateSymbol.EQUAL;
                                            con_Rei.ConditionValue = item.BaseEntry;
                                            con_Rei.Relationship = Relationship.AND;
                                            var res_Rei = parser.Search<Reimbursement>(cri_Rei);
                                            if (res_Rei.ResultFlag == false) throw new Exception(res_Rei.ResultMessage);
                                            var Rei = res_Rei.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var iteml in Rei.ReimbursementLines)
                                            {
                                                if (Rei.ReimbursementLines.IndexOf(iteml) == 0)
                                                { //取第一行的费用名称赋值
                                                    reimTypeName = iteml.ReimbursementTypeName;
                                                }
                                                if (count < 6)
                                                {
                                                    if (iteml.InvoiceNo != null)
                                                    {
                                                        if (iteml.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += iteml.InvoiceNo.Substring(iteml.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {
                                                            Invs += iteml.InvoiceNo + ",";
                                                        }

                                                    }
                                                    InvItems = Entity.CostTypeName;
                                                }
                                                count++;
                                            }
                                            break;
                                        case "BusinessTravel":
                                            var cri_bt = new Criteria();
                                            var con_bt = cri_bt.Conditions.New();
                                            con_bt.FieldName = "DocEntry";
                                            con_bt.Operation = emOperateSymbol.EQUAL;
                                            con_bt.ConditionValue = item.BaseEntry;
                                            con_bt.Relationship = Relationship.AND;
                                            var res_bt = parser.Search<BusinessTravel>(cri_bt);
                                            if (res_bt.ResultFlag == false) throw new Exception(res_bt.ResultMessage);
                                            var Reibt = res_bt.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var itembt in Reibt.BusinessTravelLines)
                                            {
                                                if (Reibt.BusinessTravelLines.IndexOf(itembt) == 0)
                                                { //取第一行的费用名称赋值
                                                    reimTypeName = itembt.ReimbursementTypeName;
                                                }
                                                if (count < 6)
                                                {
                                                    if (itembt.InvoiceNo != null)
                                                    {
                                                        if (itembt.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += itembt.InvoiceNo.Substring(itembt.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {
                                                            Invs += itembt.InvoiceNo + ",";
                                                        }
                                                    }
                                                    InvItems = Entity.CostTypeName;
                                                }
                                                count++;
                                            }
                                            break;
                                        case "Payment":
                                            var cri_p = new Criteria();
                                            var con_p = cri_p.Conditions.New();
                                            con_p.FieldName = "DocEntry";
                                            con_p.Operation = emOperateSymbol.EQUAL;
                                            con_p.ConditionValue = item.BaseEntry;
                                            con_p.Relationship = Relationship.AND;
                                            var res_p = parser.Search<Payment>(cri_p);
                                            if (res_p.ResultFlag == false) throw new Exception(res_p.ResultMessage);
                                            var Reip = res_p.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var itemp in Reip.PaymentDetailLines)
                                            {
                                                if (Reip.PaymentDetailLines.IndexOf(itemp) == 0)
                                                { //取第一行的费用名称赋值
                                                    reimTypeName = itemp.ReimbursementTypeName;
                                                }
                                                if (count < 6)
                                                {
                                                    if (itemp.InvoiceNo != null)
                                                    {
                                                        if (itemp.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += itemp.InvoiceNo.Substring(itemp.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {
                                                            Invs += itemp.InvoiceNo + ",";
                                                        }

                                                    }
                                                    InvItems = Entity.CostTypeName;
                                                }
                                                count++;
                                            }
                                            break;
                                    }

                                }
                                else
                                {
                                    switch (item.BaseType)
                                    {
                                        case "Reimbursement":
                                            var cri_Rei = new Criteria();
                                            var con_Rei = cri_Rei.Conditions.New();
                                            con_Rei.FieldName = "DocEntry";
                                            con_Rei.Operation = emOperateSymbol.EQUAL;
                                            con_Rei.ConditionValue = item.BaseEntry;
                                            con_Rei.Relationship = Relationship.AND;
                                            var res_Rei = parser.Search<Reimbursement>(cri_Rei);
                                            if (res_Rei.ResultFlag == false) throw new Exception(res_Rei.ResultMessage);
                                            var Rei = res_Rei.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var iteml in Rei.ReimbursementLines)
                                            {
                                                if (count < 6)
                                                {
                                                    if (iteml.InvoiceNo != null)
                                                    {
                                                        if (iteml.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += iteml.InvoiceNo.Substring(iteml.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {
                                                            Invs += iteml.InvoiceNo + ",";
                                                        }

                                                    }
                                                }
                                                count++;
                                            }
                                            break;
                                        case "BusinessTravel":
                                            var cri_bt = new Criteria();
                                            var con_bt = cri_bt.Conditions.New();
                                            con_bt.FieldName = "DocEntry";
                                            con_bt.Operation = emOperateSymbol.EQUAL;
                                            con_bt.ConditionValue = item.BaseEntry;
                                            con_bt.Relationship = Relationship.AND;
                                            var res_bt = parser.Search<BusinessTravel>(cri_bt);
                                            if (res_bt.ResultFlag == false) throw new Exception(res_bt.ResultMessage);
                                            var Reibt = res_bt.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var itembt in Reibt.BusinessTravelLines)
                                            {
                                                if (count < 6)
                                                {
                                                    if (itembt.InvoiceNo != null)
                                                    {
                                                        if (itembt.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += itembt.InvoiceNo.Substring(itembt.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {
                                                            Invs += itembt.InvoiceNo + ",";
                                                        }
                                                        //Invs += itembt.InvoiceNo.Substring(itembt.InvoiceNo.Length - 2) + ",";
                                                    }

                                                }
                                                count++;
                                            }
                                            break;
                                        case "Payment":
                                            var cri_p = new Criteria();
                                            var con_p = cri_p.Conditions.New();
                                            con_p.FieldName = "DocEntry";
                                            con_p.Operation = emOperateSymbol.EQUAL;
                                            con_p.ConditionValue = item.BaseEntry;
                                            con_p.Relationship = Relationship.AND;
                                            var res_p = parser.Search<Payment>(cri_p);
                                            if (res_p.ResultFlag == false) throw new Exception(res_p.ResultMessage);
                                            var Reip = res_p.BusinessObjects.FirstOrDefault();
                                            count = 0;
                                            foreach (var itemp in Reip.PaymentDetailLines)
                                            {
                                                if (count < 6)
                                                {
                                                    if (itemp.InvoiceNo != null)
                                                    {
                                                        if (itemp.InvoiceNo.Length >= 2)
                                                        {
                                                            Invs += itemp.InvoiceNo.Substring(itemp.InvoiceNo.Length - 2) + ",";
                                                        }
                                                        else
                                                        {

                                                        }
                                                        //Invs += itemp.InvoiceNo.Substring(itemp.InvoiceNo.Length - 2) + ",";
                                                    }

                                                }
                                                count++;
                                            }
                                            break;
                                    }
                                }
                            }
                            if (Entity.RecAccType == Enumerator.emRecAccType.Person)
                            {  //对私业务
                                reimTypeName = "报销" + reimTypeName;
                            }
                            if (String.IsNullOrEmpty(Invs))//也可能没有发票
                            {
                                string remark = Entity.DocNum + "；" + reimTypeName;
                                transferEntryLRP.remark = remark;
                                transferEntryLRP.purpose = remark;//用途
                            }
                            else
                            {
                                Invs = Invs.Remove(Invs.Length - 1);
                                string remark = Entity.DocNum + "；" + Invs + "；" + InvItems + "；" + reimTypeName;
                                transferEntryLRP.remark = remark;
                                transferEntryLRP.purpose = remark;//用途
                            }
                        }
                        #endregion

                        if (Entity.RecAccType == Enumerator.emRecAccType.Company)
                        {
                            //对公业务
                            transferEntryLRP.rcvBankName = Entity.Bank;// "宁波银行股份有限公司";//收款账号
                            transferEntryLRP.rcvBankNo = null;//收款账号
                            transferEntryLRP.isForIndividual = "0";//对公对私标识;1 对私 0 对公
                                                                   //对公的 付款单单据编号； 发票号码1，发票号码2；发票项目名称
                        }
                        else
                        {
                            transferEntryLRP.isForIndividual = "1";//对公对私标识;1 对私 0 对公
                        }


                        transferEntryLRP.amt = Entity.Amount;//金额
                        transferEntryLRP.difBank = Entity.difBank == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes ? "1" : "0";//是否同行转账??????????????????????????????????
                        transferEntryLRP.areaSign = "1";//同城异地标识(付款账户是宁波银行的不无要求，其他行的手续费会不一样。)
                        transferEntryLRP.isSubscribe = null;//是否预约支付
                        transferEntryLRP.wishPayTime = null;//预约转账时间
                        transferEntryLRP.isTellRcv = null;//是否短信通知收款人
                        transferEntryLRP.rcvMobile = null;//收款方手机号
                        transferEntryLRP.subaAccountSerial = null; //子户序号

                        if (transferEntryLRP.custId == null || transferEntryLRP.custId == "")
                        {
                            throw new Exception("财资系统十位集团客户号不能为空，请检查");
                        }
                        else if (transferEntryLRP.corpCode == null || transferEntryLRP.corpCode == "")
                        {
                            throw new Exception("银行财资单位代码不能为空，请检查");
                        }
                        else
                        {
                            Logger.Writer("是嘉恒翔财资系统：MagicBox.BankLRP.Nb.singleTransfer");
                            var bankResultLRP = MagicBox.BankLRP.Nb.singleTransfer(appKeyJHX, transferEntryLRP);
                            if (bankResultLRP != null && bankResultLRP.Head.Txn_Rsp_Cd_Dsc == "000000" && bankResultLRP.Data.retCode == "0000")
                            {
                                //回写银行交易流水号
                                Entity.BankSerialNo = serialNo;
                                var result_c = parser.Save(Entity);
                                if (result_c.ResultFlag == false) throw new Exception(result_c.ResultMessage);
                            }
                            else
                            {
                                if (bankResultLRP == null)
                                {
                                    throw new Exception("调用宁波银行嘉恒翔财资接口无任何反馈，请联系管理员");
                                }
                                else
                                {
                                    throw new Exception("嘉恒翔财资  银行处理错误\r\n交易描述：" + bankResultLRP.Head.Txn_Rsp_Inf + " \r\n 错误描述：" + bankResultLRP.Data.retMsg);
                                }
                            }

                        }
                    }

                }
                else
                {
                    throw new Exception("不是宁波银行或币种不是CNY");
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);

                return new WebApiResponse()
                {
                    RecordCount = 1,
                    data = Entity
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = ex.Message
                };
                throw ex;
            }

        }

        /// <summary>
        /// 获取银行信息
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="parser"></param>
        /// <returns></returns>
        private IList<IBank> getNbBank(Cash Entity, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Currency";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "CNY";
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "BankName";
            con.Operation = emOperateSymbol.CONTAIN;
            con.ConditionValue = "宁波";
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "Code";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Entity.BankCode;
            var bankInfoResult = parser.Search<IBank>(cri);
            if (bankInfoResult.ResultFlag == false) throw new Exception(bankInfoResult.ResultMessage);
            return bankInfoResult.BusinessObjects;
        }

        /// <summary>
        /// 保存发票信息
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveInvoice(Payment entity, int currentUserId)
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
                    var resultSearchPR = parser.Search<IPayment>(cripr);
                    if (resultSearchPR.ResultFlag == false) throw new Exception(resultSearchPR.ResultMessage);
                    var pr = resultSearchPR.BusinessObjects.FirstOrDefault();
                    if (pr != null)
                    {
                        throw new Exception($"此发票已在系统中存在，不允许重复使用。发票号码为【{inv}】");
                    }
                }
                parser.BeginTransaction();
                var secResult = parser.Save<IPayment>(entity);
                if (secResult.ResultFlag == false) throw new Exception("错误:" + secResult.ResultMessage);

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
                var resultSearch = parser.Search<IPaymentRequest>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                var paymentRequest = resultSearch.BusinessObjects.FirstOrDefault();
                if (paymentRequest != null)
                {
                    paymentRequest.VatCode = entity.VatCode;
                    paymentRequest.VatName = entity.VatName;
                    paymentRequest.VatRate = (decimal)entity.VatRate;
                    paymentRequest.InvoiceDate = entity.InvoiceDate;
                    paymentRequest.InvoiceNo = entity.InvoiceNo;
                    paymentRequest.IsWaitInvoice = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    var resultSave = parser.Save<IPaymentRequest>(paymentRequest);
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

        /// <summary>
        /// 公司内部自动生成收款单
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="parser"></param>
        /// <returns></returns>
        public WebApiResponse AutoReceipt(Payment Entity, int currentUserId, BusinessObjectParser parser)
        {
            if (String.IsNullOrEmpty(Entity.BPCode))
            {
                return new WebApiResponse
                {
                    RecordCount = 0,
                    data = "收款公司为空"
                };
            }
            var cria = new Criteria();
            var con = cria.Conditions.New();
            con.FieldName = "BPCode";
            con.ConditionType = emConditionType.FieldValue;
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Entity.BPCode;
            con.Relationship = Relationship.AND;
            var searResult1 = parser.Search<IBusinessPartner>(cria);
            var searResult1B = searResult1.BusinessObjects.First();

            var criB = new Criteria();
            var conl = criB.Conditions.New();
            con.FieldName = "ACCode";
            con.ConditionType = emConditionType.FieldValue;
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Entity.InvCompanyId;
            con.Relationship = Relationship.AND;
            var searResult2 = parser.Search<IAccountingCompany>(cria);
            var searResult1A = searResult2.BusinessObjects.First();
            //内部
            if (searResult1B.BPType == Enumerator.emBPType.BranchOffice)
            {
                var collection = new Collection();
                #region 序列号
                var serial = new SerialNumberManager();
                var serialResult = serial.GetDocSerialNumber(collection.ObjectType, parser);
                if (serialResult.RecordCount == 1)
                {
                    collection.DocNum = serialResult.data.ToString();
                    var saveSerial = serial.SaveDocSerialNumber(parser, collection.ObjectType, collection.DocNum);
                }
                #endregion
                collection.CompanyId = Entity.CompanyId;
                collection.BaseEntry = Entity.DocEntry.ToString();
                collection.BaseType = Entity.ObjectType;
                collection.CreateDate = Convert.ToDateTime(Entity.UpdateDate);
                collection.CreatorId = Convert.ToInt32(Entity.UpdatorId);
                collection.DocDate = Entity.DocDate;
                collection.BPCode = searResult1A.BPCode;//付款公司
                collection.BPName = searResult1A.BPName;
                collection.AccountCode = Entity.AccountCode;
                collection.AccountName = Entity.AccountName;
                collection.Bank = Entity.Bank;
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
                //业务伙伴中标记了该业务伙伴的记账公司，所以直接获取业务伙伴的记账公司
                collection.InvCompanyId = searResult1B.InvCompanyId;//记账公司
                collection.InvCompanyName = searResult1B.InvCompanyName;
                //部门
                collection.InvOrganizationCode = Entity.InvOrganizationCode;
                collection.InvOrganizationName = Entity.InvOrganizationName;
                collection.Attachments = Entity.Attachments;
                //生成的收款单获取对应付款单的备注
                collection.Remarks = Entity.Remarks;
                collection.OtherTip = Entity.OtherTip;
                //费用类型、姓名
                collection.ReimbursementType = Entity.ReimbursementType;
                collection.EmployeePersonId = Entity.EmployeePersonId;
                collection.EmployeePersonName = Entity.EmployeePersonName;

                #region 如果付款单主表填写了发票信息，生成的收款单  默认勾选是否记销项税，发票信息直接带出
                if (Entity.Invoice == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    collection.Invoice = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    collection.VatCode = Entity.VatCode;
                    collection.VatName = Entity.VatName;
                    collection.VatRate = Entity.VatRate;
                    collection.InvoiceDate = Entity.InvoiceDate;
                    collection.InvoiceNo = Entity.InvoiceNo;
                    collection.InvoiceQty = Entity.InvoiceQty;
                    collection.AmountVat = Math.Round((decimal)(collection.Amount - collection.Amount / (1 + Entity.VatRate)), 2);
                }
                #endregion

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
        /// 获取需要付款的单据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetOpenOrder(WebApiRequest request ,int currentUserId)
        {

            var parser = new BusinessObjectParser();
            var user = UserManager.GetUser(currentUserId);
            Criteria criteria = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                var lastCon = criteria.Conditions.LastOrDefault();
                if (lastCon != null) lastCon.Relationship = Relationship.AND;
                var con = criteria.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
            }
            var response = parser.Search<V_OpenOrder4Payment>(criteria);
            if (!response.ResultFlag)
            {
                throw new Exception(response.ResultMessage);
            }
            var response_Count = parser.SearchCounter<V_OpenOrder4Payment>(criteria);
            return new WebApiResponse
            {
                RecordCount = response_Count,
                data = response.BusinessObjects
            };
        }

        /// <summary>
        /// 获取银行水单
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="fileName"></param>
        /// <returns></returns>
        public WebApiResponse GetReceiptBankDoc(Cash entity, string folder)
        {
            var parser = new BusinessObjectParser();
            var custId = getNbBank(entity, parser).FirstOrDefault().BankFinanceCode;
            //var query = new MagicBox.Bank.Nb.queryReceiptRef();
            var queryLRP = new MagicBox.BankLRP.Nb.queryReceiptRef();

            #region 跟据记账公司判断是嘉恒翔财资还是海翔财资
            var criAC = new Criteria();
            var conAC = criAC.Conditions.New();
            conAC.FieldName = "ACCode";
            conAC.Operation = emOperateSymbol.EQUAL;
            conAC.ConditionValue = entity.InvCompanyId;
            conAC.Relationship = Relationship.AND;
            var resAC = parser.Search<AccountingCompany>(criAC);
            if (resAC.ResultFlag == false) throw new Exception(resAC.ResultMessage);
            var ReiAC = resAC.BusinessObjects.FirstOrDefault();
            #endregion

            if (ReiAC.PaySystem == Enumerator.emPaySystem.HX)
            {
                queryLRP.custId = custId;
                /*
                 * 只能为：0，1，2，3
                 * 0：erp批次编号查询 1：:单账户查询 2：多账户查询 3: erp单笔付款编号查询或批次明细编号查询
                 */
                queryLRP.queryFlag = "3";
                queryLRP.serialNo = entity.BankSerialNo;
                var appKeyHX = "b51b1942-087e-4b80-9bf6-f8a7ee9ed9d1";//海翔appkey


                var resultReceipt = MagicBox.BankLRP.Nb.queryReceipt(appKeyHX, queryLRP);
                if (resultReceipt != null && resultReceipt.Head.Txn_Rsp_Cd_Dsc == "000000" && resultReceipt.Data.retCode == "0000")
                {
                    Thread.Sleep(10000);//生成的太慢 等5秒再下载

                    var downloadQuery = new MagicBox.BankLRP.Nb.getGeneralDownloadUrlRef();
                    downloadQuery.custId = custId;
                    downloadQuery.downloadNo = resultReceipt.Data.downloadNo;
                    /*
                     * RECEIPT：回单
                     * DETAIL：明细
                     * BANKNO：联行号
                     * BILLSTATEMENT:对账单
                     * 
                     */
                    downloadQuery.tradeType = MagicBox.BankLRP.Nb.emTradeType.RECEIPT;
                    var resultDownload = MagicBox.BankLRP.Nb.getGeneralDownloadUrl(appKeyHX, downloadQuery);

                    if (resultDownload != null && resultDownload.Head.Txn_Rsp_Cd_Dsc == "000000" && resultDownload.Data.retCode == "0000")
                    {
                        if (resultDownload.Data.TransState == "0")
                        {
                            var url = resultDownload.Data.downloadUrl;
                            #region 下载银行水单
                            var fileName = folder + "\\" + entity.BankSerialNo + ".zip";
                            MagicBox.Common.WebApi.WebApiMethod.DownloadFile(url, fileName);
                            //entity.Enclosure = fileName;
                            //entity.EnclosureName = entity.BankSerialNo + ".zip";
                            ////
                            entity.Attachments = System.Configuration.ConfigurationManager.AppSettings["files"].ToString() + "/" + entity.BankSerialNo + ".zip";
                            var result = parser.Save<ICash>(entity);
                            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                            #endregion
                            return new WebApiResponse { data = "successfully", RecordCount = 1 };
                        }
                        else
                        {
                            throw new Exception("海翔财资调用宁波银行接口返回错误：" + resultDownload.Data.transMsg);
                        }
                    }
                    else
                    {
                        if (resultDownload == null)
                        {
                            throw new Exception("海翔财资调用宁波银行接口无任何反馈，请联系管理员");
                        }
                        else
                        {
                            throw new Exception("海翔财资银行处理错误\r\n交易描述：" + resultDownload.Head.Txn_Rsp_Inf + " \r\n 错误描述：" + resultDownload.Data.retMsg);
                        }
                    }
                }
                else
                {
                    if (resultReceipt == null)
                    {
                        throw new Exception("海翔财资调用宁波银行接口无任何反馈，请联系管理员");
                    }
                    else
                    {
                        throw new Exception("海翔财资 银行处理错误\r\n交易描述：" + resultReceipt.Head.Txn_Rsp_Inf + " \r\n 错误描述：" + resultReceipt.Data.retMsg);
                    }
                }
            }
            if (ReiAC.PaySystem == Enumerator.emPaySystem.JHX)
            {
                queryLRP.custId = custId;
                /*
                 * 只能为：0，1，2，3
                 * 0：erp批次编号查询 1：:单账户查询 2：多账户查询 3: erp单笔付款编号查询或批次明细编号查询
                 */
                queryLRP.queryFlag = "3";
                queryLRP.serialNo = entity.BankSerialNo;
                var appKeyJHX = "dc0bec7b-4ad3-4673-8393-57c2bbca48b6";//嘉恒翔appkey
                var resultReceiptLRP = MagicBox.BankLRP.Nb.queryReceipt(appKeyJHX, queryLRP);
                if (resultReceiptLRP != null && resultReceiptLRP.Head.Txn_Rsp_Cd_Dsc == "000000" && resultReceiptLRP.Data.retCode == "0000")
                {
                    Thread.Sleep(10000);//生成的太慢 等5秒再下载

                    var downloadQueryLRP = new MagicBox.BankLRP.Nb.getGeneralDownloadUrlRef();
                    downloadQueryLRP.custId = custId;
                    downloadQueryLRP.downloadNo = resultReceiptLRP.Data.downloadNo;
                    /*
                     * RECEIPT：回单
                     * DETAIL：明细
                     * BANKNO：联行号
                     * BILLSTATEMENT:对账单
                     * 
                     */
                    downloadQueryLRP.tradeType = MagicBox.BankLRP.Nb.emTradeType.RECEIPT;
                    var resultDownloadLRP = MagicBox.BankLRP.Nb.getGeneralDownloadUrl(appKeyJHX, downloadQueryLRP);

                    if (resultDownloadLRP != null && resultDownloadLRP.Head.Txn_Rsp_Cd_Dsc == "000000" && resultDownloadLRP.Data.retCode == "0000")
                    {
                        if (resultDownloadLRP.Data.TransState == "0")
                        {
                            var url = resultDownloadLRP.Data.downloadUrl;
                            #region 下载银行水单
                            var fileName = folder + "\\" + entity.BankSerialNo + ".zip";
                            MagicBox.Common.WebApi.WebApiMethod.DownloadFile(url, fileName);
                            //entity.Enclosure = fileName;
                            //entity.EnclosureName = entity.BankSerialNo + ".zip";
                            ////
                            entity.Attachments = System.Configuration.ConfigurationManager.AppSettings["files"].ToString() + "/" + entity.BankSerialNo + ".zip";
                            var result = parser.Save<ICash>(entity);
                            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                            #endregion
                            return new WebApiResponse { data = "successfully", RecordCount = 1 };
                        }
                        else
                        {
                            throw new Exception("调用嘉恒翔宁波银行接口返回错误：" + resultDownloadLRP.Data.transMsg);
                        }
                    }
                    else
                    {
                        if (resultDownloadLRP == null)
                        {
                            throw new Exception("调用嘉恒翔宁波银行接口无任何反馈，请联系管理员");
                        }
                        else
                        {
                            throw new Exception("嘉恒翔银行处理错误\r\n交易描述：" + resultDownloadLRP.Head.Txn_Rsp_Inf + " \r\n 错误描述：" + resultDownloadLRP.Data.retMsg);
                        }
                    }
                }
                else
                {
                    if (resultReceiptLRP == null)
                    {
                        throw new Exception("嘉恒翔调用宁波银行接口无任何反馈，请联系管理员");
                    }
                    else
                    {
                        throw new Exception("嘉恒翔银行处理错误\r\n交易描述：" + resultReceiptLRP.Head.Txn_Rsp_Inf + " \r\n 错误描述：" + resultReceiptLRP.Data.retMsg);
                    }
                }
            }

            return new WebApiResponse { data = "Fail", RecordCount = 0 };
        }
    }
}
