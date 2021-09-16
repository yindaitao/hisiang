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
using System.Data;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 付款开票
    /// </summary>
    public class PaymentInvoiceManager : DocumentData<PaymentInvoice>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(PaymentInvoice entity, int? currentUserId)
        {
            var result = new WebApiResponse
            {
                RecordCount = -1,
                data = "err"
            };
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                if (entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
                {
                    if (entity.isFirstMoney == Enumerator.emInvoiceTP.Payment)
                    {
                        entity.OpenAmount = 0;
                        foreach (var line in entity.PaymentInvoiceSources)
                        {
                            #region 付款单
                            var cri = new Criteria();
                            var con = cri.Conditions.New();
                            con.FieldName = "ObjType";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = line.BaseType;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = line.BaseEntry;
                            var prs = parser.Search<IPayment>(cri);
                            if (prs.ResultFlag == false) throw new Exception(prs.ResultMessage);
                            var iPayment = prs.BusinessObjects.FirstOrDefault();
                            #endregion
                            #region 付款申请单
                            cri = new Criteria();
                            con = cri.Conditions.New();
                            con.FieldName = "ObjType";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = iPayment.BaseType;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = iPayment.BaseEntry;
                            var prsr = parser.Search<IPaymentRequest>(cri);
                            if (prsr.ResultFlag == false) throw new Exception(prsr.ResultMessage);
                            var iPaymentRequest = prsr.BusinessObjects.FirstOrDefault();
                            #endregion
                            foreach (var invoice in entity.PaymentInvoiceLines)
                            {
                                #region 付款单
                                var iPaymentLine = iPayment.PaymentDetailLines.New();
                                iPaymentLine.Amount = invoice.Amount;
                                iPaymentLine.AmountBeforeVat = invoice.AmountBeforeVat;
                                iPaymentLine.AmountVat = invoice.AmountVat;
                                iPaymentLine.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                iPaymentLine.Count = invoice.Count;
                                //iPaymentLine.Currency = invoice.Currency;
                                iPaymentLine.ImgName = invoice.ImgName;
                                iPaymentLine.Imgs = invoice.Imgs;
                                iPaymentLine.InvoiceCode = invoice.InvoiceCode;
                                iPaymentLine.InvoiceDate = invoice.InvoiceDate;
                                iPaymentLine.InvoiceNo = invoice.InvoiceNo;
                                iPaymentLine.LineNum = invoice.LineNum;
                                iPaymentLine.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Close;
                                iPaymentLine.Remarks = invoice.Remarks;
                                iPaymentLine.VatCode = invoice.VatCode;
                                iPaymentLine.VatName = invoice.VatName;
                                iPaymentLine.VatRate = invoice.VatRate;
                                #endregion
                                #region 付款申请单
                                var iPaymentRequestLine = iPaymentRequest.PaymentRequestDetailLines.New();
                                iPaymentRequestLine.DocEntry = iPaymentRequest.DocEntry;
                                iPaymentRequestLine.Amount = invoice.Amount;
                                iPaymentRequestLine.AmountBeforeVat = invoice.AmountBeforeVat;
                                iPaymentRequestLine.AmountVat = invoice.AmountVat;
                                iPaymentRequestLine.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                iPaymentRequestLine.Count = invoice.Count;
                                //iPaymentRequestLine.Currency = invoice.Currency;
                                iPaymentRequestLine.ImgName = invoice.ImgName;
                                iPaymentRequestLine.Imgs = invoice.Imgs;
                                iPaymentRequestLine.InvoiceCode = invoice.InvoiceCode;
                                iPaymentRequestLine.InvoiceDate = invoice.InvoiceDate;
                                iPaymentRequestLine.InvoiceNo = invoice.InvoiceNo;
                                iPaymentRequestLine.LineNum = invoice.LineNum;
                                iPaymentRequestLine.VisibleOrder = iPaymentRequestLine.LineNum;
                                iPaymentRequestLine.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Close;
                                iPaymentRequestLine.Remarks = invoice.Remarks;
                                iPaymentRequestLine.VatCode = invoice.VatCode;
                                iPaymentRequestLine.VatName = invoice.VatName;
                                iPaymentRequestLine.VatRate = invoice.VatRate;
                                #endregion
                            }
                            iPayment.OpenAmount = 0;
                            iPayment.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            iPayment.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                            var rsp = parser.Save<IPayment>(iPayment);
                            if (rsp.ResultFlag == false) throw new Exception(rsp.ResultMessage);
                            var rspr = parser.Save<IPaymentRequest>(iPaymentRequest);
                            if (rspr.ResultFlag == false) throw new Exception(rspr.ResultMessage);
                        }
                    }
                    if (entity.isFirstMoney == Enumerator.emInvoiceTP.Ticket)
                    {
                        entity.OpenAmount = entity.Amount;
                    }
                }
                else
                {
                    entity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    entity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                    entity.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                }
                result = base.Save(entity, currentUserId, parser);
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
            return result;
        }
    }
}
