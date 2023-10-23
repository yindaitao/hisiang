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
                                        collectEntity.OpenAmount += item.Amount;
                                        collectEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;
                                        collectEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                                        if (collectEntity.OpenAmount > collectEntity.Amount)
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
                    #region 使用备用金
                    if (Entity.PaymentType == null) throw new Exception("请选择从哪个账户支付");
                    if (Entity.PaymentType == Enumerator.emPaymentType.OtherCash)
                    {
                        PettyCashOut(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser
                                    , (decimal)(Entity.Commiession == null?0: Entity.Commiession)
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
                                #region 有冲预付款，重新计算预付款剩余情况
                                if (Rei.IsRepaymentPrepay == Enumerator.emYesOrNo.Yes)
                                {
                                    foreach (var item in Rei.ReimbursementPrepaymentLines)
                                    {
                                        #region 预付款回写
                                        var pepreEntity = GetPePrePaymentInfo(item.BaseEntry, parser);
                                        pepreEntity.OpenAmount -= item.Amount;
                                        if (pepreEntity.OpenAmount < 0)
                                        {
                                            throw new Exception("本次冲销金额大于未清金额，请检查");
                                        }
                                        if (pepreEntity.OpenAmount == 0)
                                        {
                                            pepreEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                            pepreEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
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
                                        collectEntity.OpenAmount -= item.Amount;
                                        if (collectEntity.OpenAmount < 0)
                                        {
                                            throw new Exception("本次冲销金额大于未清金额，请检查");
                                        }
                                        if (collectEntity.OpenAmount == 0)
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
                                    Pepre.FinalState = Enumerator.emFinalState.Finish;
                                }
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
            return new WebApiResponse { 
                RecordCount = response_Count,
                data = response.BusinessObjects
            };
        }
    }
}
