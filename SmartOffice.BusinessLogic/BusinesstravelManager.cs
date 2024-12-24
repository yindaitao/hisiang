using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static SmartOffice.Common;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 差旅报销
    /// </summary>
    public class BusinessTravelManager : DocumentData<BusinessTravel>
    {

        /// <summary>
        /// 获取当前用户未清的报销金额
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetBuainessTravelBalance(int currentUserId)
        {
            var sql = $@"Select SUM(ISNULL(T0.Amount,0)) Amount
                                    From BusinessTravel T0
	                                    INNER JOIN BusinessTravelRequest T1 On T0.BaseType = T1.ObjType And T0.BaseEntry = T1.DocEntry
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
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="flag">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(BusinessTravel Entity, int currentUserId, emSaveMethod method)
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
                        BankVoucherNoOut<IBusinessTravel>(Entity, parser);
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
                var searResult = parser.Search<IBusinessTravelRequest>(cri);
                if (searResult.ResultFlag == false) throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);
                #endregion
                var requestEntity = searResult.BusinessObjects.FirstOrDefault();
                #region 作废
                if (method == emSaveMethod.Canceled)
                {
                    requestEntity.FinalState = Enumerator.emFinalState.Delete;
                    requestEntity.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    //差旅报销申请如果选择过出差申请，作废差旅报销单需要把出差单还原为可关联状态
                    if (requestEntity.TripEntry != 0 ) {
                        var criT = new Criteria();
                        var conT = criT.Conditions.New();
                        conT.FieldName = "DocEntry";
                        conT.ConditionType = emConditionType.FieldValue;
                        conT.Operation = emOperateSymbol.EQUAL;
                        conT.ConditionValue = requestEntity.TripEntry;
                        conT.Relationship = Relationship.AND;
                        var searT = parser.Search<ITrip>(criT);
                        if (searT.ResultFlag == false) throw new Exception("查询差旅报销对应出差单时错误：" + searT.ResultMessage);
                        var trip = searT.BusinessObjects.FirstOrDefault();
                        trip.IsBusinessTravel = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                        var secT= parser.Save<ITrip>(trip);
                        if (!secT.ResultFlag) { throw new Exception("保存出差单错误:" + secT.ResultMessage); }
                    }
                }
                #endregion
                #region 完结
                if (method == emSaveMethod.Finish)
                {
                    requestEntity.Attachments = Entity.Attachments;
                    requestEntity.FinalState = Enumerator.emFinalState.Finish;
                    requestEntity.PayDate = Entity.PayDate;
                    #region 使用备用金
                    if (Entity.PaymentType == Enumerator.emPaymentType.OtherCash)
                    {
                        PettyCashOut(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser, Entity.Commiession, Entity.Remarks);
                    }
                    #endregion

                    #region 有冲销借款，重新计算借款剩余情况
                    if (Entity.IsRepaymentBorrow == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.BusinessTravelRepaymentLines)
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

                    #region 生成付款单(已注释)
                    //Payment payment = new Payment();
                    //#region 序列号
                    //var serial = new SerialNumberManager();
                    //var serialResult = serial.GetDocSerialNumber(payment.ObjectType, parser);
                    //if (serialResult.RecordCount == 1)
                    //{
                    //    payment.DocNum = serialResult.data.ToString();
                    //    var saveSerial = serial.SaveDocSerialNumber(parser, payment.ObjectType, payment.DocNum);
                    //}
                    //#endregion
                    //payment.DocDate = DateTime.Now;
                    //payment.CompanyId = Entity.CompanyId;
                    ////payment.ReimbursementType = Entity.ReimbursementType;
                    ////payment.ShareType = Entity.ShareType;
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
                    ////payment.CostTypeCode = Entity.CostTypeCode;
                    ////payment.CostTypeType = Entity.CostTypeType;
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
                }
                #endregion
                var secResult = parser.Save<IBusinessTravelRequest>(requestEntity);
                if (!secResult.ResultFlag) { throw new Exception("错误:" + secResult.ResultMessage); }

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
