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
    public class V_PaymentManager : DocumentData<Payment>
    {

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
                    if (Entity.Amount > 0 && Entity.PaymentType != Enumerator.emPaymentType.NoNeedPay)
                    {
                        BankVoucherNoOut<IPayment>(Entity, parser);
                    }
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
                    foreach (PaymentLine line in Entity.PaymentLines)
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
                                    int lineIndex = Entity.PaymentLines.IndexOf(line);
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
                                if (Entity.PaymentLines.IndexOf(line) == 0)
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
                                    int lineIndex = Entity.PaymentLines.IndexOf(line);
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
                                if (Entity.PaymentLines.IndexOf(line) == 0)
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
                                    int lineIndex = Entity.PaymentLines.IndexOf(line);
                                    throw new Exception($"第【{lineIndex + 1}】行 已作废，请确认");
                                }
                                Bor.PayType = Entity.PayType;
                                Bor.PaymentType = Entity.PaymentType;
                                Bor.VoucherNo = Entity.VoucherNo;
                                Bor.PayDate = Entity.PayDate;
                                Bor.BankCode = Entity.BankCode;
                                Bor.BankAccount = Entity.BankAccount;
                                Bor.CommiessionCurrency = Entity.CommiessionCurrency;
                                if (Entity.PaymentLines.IndexOf(line) == 0)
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
