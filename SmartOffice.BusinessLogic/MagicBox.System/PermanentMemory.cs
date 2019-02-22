using MagicBox.Core;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 常驻内存
    /// </summary>
    public static class PermanentMemory
    {
        /// <summary>
        /// 实例化
        /// </summary>
        public static void Instance(ApprovalNoteManager manager)
        {
            manager.ApproveNoticeEvent += Manager_ApproveNoticeEvent;
        }

        /// <summary>
        /// 此方法中，不需要考虑事务的问题，因为事项已在上游事件中处理
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="bo"></param>
        private static void Manager_ApproveNoticeEvent(BusinessObjectParser parser, object bo)
        {
            try
            {
                switch ((bo as IField).ObjectType)
                {
                    case "PreReceiptPaymentRequest"://预收款申请审批后处理
                        //#region 预收款申请审批后处理
                        //if ((bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved)
                        //{
                        //    var prereceiptPayment = new PreReceiptPayment();
                        //    prereceiptPayment.BPCode = (bo as IPreReceiptPaymentRequest).BPCode;
                        //    prereceiptPayment.Amount = (bo as IPreReceiptPaymentRequest).Amount;
                        //    prereceiptPayment.OpenAmount = prereceiptPayment.Amount;
                        //    prereceiptPayment.Remarks = (bo as IPreReceiptPaymentRequest).Remarks;

                        //    prereceiptPayment.CreatorId = (bo as IPreReceiptPaymentRequest).CreatorId;
                        //    prereceiptPayment.CreateDate = (bo as IPreReceiptPaymentRequest).CreateDate;

                        //    prereceiptPayment.BaseEntry = (bo as IPreReceiptPaymentRequest).DocEntry;
                        //    prereceiptPayment.BaseType = "PreReceiptPaymentRequest";

                        //    prereceiptPayment.JournalStatus = Core.Data.Enumerator.emDocStatus.Open;
                        //    prereceiptPayment.OpenJournalAmount = (bo as IPreReceiptPaymentRequest).Amount;


                        //    var result = parser.Save<IPreReceiptPayment>(prereceiptPayment);
                        //    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                        //    (bo as IPreReceiptPaymentRequest).OpenAmount = 0;
                        //    (bo as IPreReceiptPaymentRequest).DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                        //    (bo as IPreReceiptPaymentRequest).Closed = Core.Data.Enumerator.emYesOrNo.Yes;


                        //    var resultRequest = parser.Save<IPreReceiptPaymentRequest>((bo as IPreReceiptPaymentRequest));
                        //    if (resultRequest.ResultFlag == false) throw new Exception(resultRequest.ResultMessage);
                        //}
                        //#endregion
                        break;

                    case "PreDisbursePaymentRequest"://预付款申请审批后处理
                        //#region 预付款申请审批后处理
                        //if ((bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved)
                        //{

                        //    var prereceiptPayment = new PreDisbursePayment();
                        //    prereceiptPayment.BPCode = (bo as IPreDisbursePaymentRequest).BPCode;
                        //    prereceiptPayment.Amount = (bo as IPreDisbursePaymentRequest).Amount;
                        //    prereceiptPayment.OpenAmount = prereceiptPayment.Amount;
                        //    prereceiptPayment.Remarks = (bo as IPreDisbursePaymentRequest).Remarks;
                        //    prereceiptPayment.AccountName = (bo as IPreDisbursePaymentRequest).AccountName;
                        //    prereceiptPayment.OpeningBank = (bo as IPreDisbursePaymentRequest).OpeningBank;
                        //    prereceiptPayment.BankAccount = (bo as IPreDisbursePaymentRequest).BankAccount;

                        //    prereceiptPayment.CreatorId = (bo as IPreDisbursePaymentRequest).CreatorId;
                        //    prereceiptPayment.CreateDate = (bo as IPreDisbursePaymentRequest).CreateDate;

                        //    prereceiptPayment.BaseEntry = (bo as IPreDisbursePaymentRequest).DocEntry;
                        //    prereceiptPayment.BaseType = "PreDisbursePaymentRequest";

                        //    prereceiptPayment.JournalStatus = Core.Data.Enumerator.emDocStatus.Open;
                        //    prereceiptPayment.OpenJournalAmount = (bo as IPreDisbursePaymentRequest).Amount;

                        //    var result = parser.Save<IPreDisbursePayment>(prereceiptPayment);
                        //    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                        //    (bo as IPreDisbursePaymentRequest).OpenAmount = 0;
                        //    (bo as IPreDisbursePaymentRequest).DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                        //    (bo as IPreDisbursePaymentRequest).Closed = Core.Data.Enumerator.emYesOrNo.Yes;

                        //    var resultRequest = parser.Save<IPreDisbursePaymentRequest>((bo as IPreDisbursePaymentRequest));
                        //    if (resultRequest.ResultFlag == false) throw new Exception(resultRequest.ResultMessage);
                        //}
                        //#endregion
                        break;

                    case "DisbursePaymentRequest"://付款申请审批后处理
                        //#region 付款申请审批后处理
                        //if ((bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved)
                        //{
                        //    var prereceiptPayment = new DisbursePayment();
                        //    prereceiptPayment.BPCode = (bo as IDisbursePaymentRequest).BPCode;
                        //    prereceiptPayment.Amount = (bo as IDisbursePaymentRequest).Amount;
                        //    prereceiptPayment.OpenAmount = prereceiptPayment.Amount;
                        //    prereceiptPayment.OpenInvoice = prereceiptPayment.Amount;
                        //    prereceiptPayment.Remarks = (bo as IDisbursePaymentRequest).Remarks;
                        //    prereceiptPayment.IsInvoice = (bo as IDisbursePaymentRequest).IsInvoice;
                        //    prereceiptPayment.isFirstMoney = (bo as IDisbursePaymentRequest).isFirstMoney;
                        //    foreach (var item in (bo as IDisbursePaymentRequest).DisbursePaymentRequestLines)
                        //    {
                        //        DisbursePaymentLine Dis = new DisbursePaymentLine();
                        //        Dis.LineNum = item.LineNum;
                        //        Dis.BaseType = item.BaseType;
                        //        Dis.BaseLine = item.BaseLine.Value;
                        //        Dis.BaseEntry = item.BaseEntry;
                        //        Dis.Total = item.Total;
                        //        Dis.LineStatus = item.LineStatus;
                        //        Dis.Remarks = item.Remarks;
                        //        prereceiptPayment.DisbursePaymentLines.Add(Dis);
                        //    }

                        //    prereceiptPayment.CreatorId = (bo as IDisbursePaymentRequest).CreatorId;
                        //    prereceiptPayment.CreateDate = (bo as IDisbursePaymentRequest).CreateDate;

                        //    prereceiptPayment.BaseEntry = (bo as IDisbursePaymentRequest).DocEntry;
                        //    prereceiptPayment.BaseType = "DisbursePaymentRequest";

                        //    var result = parser.Save<IDisbursePayment>(prereceiptPayment);
                        //    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                        //    (bo as IDisbursePaymentRequest).OpenAmount = 0;
                        //    (bo as IDisbursePaymentRequest).DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                        //    (bo as IDisbursePaymentRequest).Closed = Core.Data.Enumerator.emYesOrNo.Yes;

                        //    var resultRequest = parser.Save<IDisbursePaymentRequest>((bo as IDisbursePaymentRequest));
                        //    if (resultRequest.ResultFlag == false) throw new Exception(resultRequest.ResultMessage);
                        //}
                        //#endregion
                        break;

                    case "DisburseRefundRequest"://付款退款申请审批后处理
                        //#region 付款退款申请审批后处理
                        //if ((bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved)
                        //{
                        //    var prereceiptPayment = new DisburseRefund();
                        //    prereceiptPayment.BPCode = (bo as IDisburseRefundRequest).BPCode;
                        //    prereceiptPayment.BPName = (bo as IDisburseRefundRequest).BPName;
                        //    prereceiptPayment.Amount = (bo as IDisburseRefundRequest).Amount;
                        //    prereceiptPayment.OpenAmount = prereceiptPayment.Amount;
                        //    prereceiptPayment.Remarks = (bo as IDisburseRefundRequest).Remarks;
                        //    prereceiptPayment.RefundType = (bo as IDisburseRefundRequest).RefundType;
                        //    foreach (var item in (bo as IDisburseRefundRequest).DisburseRefundRequestLines)
                        //    {
                        //        DisburseRefundLine Dr = new DisburseRefundLine();
                        //        Dr.LineNum = item.LineNum;
                        //        Dr.BaseType = item.BaseType;
                        //        Dr.BaseEntry = item.BaseEntry;
                        //        Dr.Total = item.Total;
                        //        Dr.LineStatus = item.LineStatus;
                        //        Dr.Remarks = item.Remarks;
                        //        prereceiptPayment.DisburseRefundLines.Add(Dr);
                        //    }

                        //    prereceiptPayment.CreatorId = (bo as IDisburseRefundRequest).CreatorId;
                        //    prereceiptPayment.CreateDate = (bo as IDisburseRefundRequest).CreateDate;

                        //    prereceiptPayment.BaseEntry = (bo as IDisburseRefundRequest).DocEntry;
                        //    prereceiptPayment.BaseType = "DisburseRefundRequest";

                        //    var result = parser.Save<IDisburseRefund>(prereceiptPayment);
                        //    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                        //    //(bo as IDisburseRefundRequest).OpenAmount = 0;
                        //    (bo as IDisburseRefundRequest).DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                        //    (bo as IDisburseRefundRequest).Closed = Core.Data.Enumerator.emYesOrNo.Yes;

                        //    var resultRequest = parser.Save<IDisburseRefundRequest>((bo as IDisburseRefundRequest));
                        //    if (resultRequest.ResultFlag == false) throw new Exception(resultRequest.ResultMessage);
                        //}
                        //#endregion
                        break;

                    case "ReceiptRefundRequest"://收款退款申请审批后处理
                        //#region 收款退款申请审批后处理
                        //if ((bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved)
                        //{
                        //    var prereceiptPayment = new ReceiptRefund();
                        //    prereceiptPayment.BPCode = (bo as IReceiptRefundRequest).BPCode;
                        //    prereceiptPayment.Amount = (bo as IReceiptRefundRequest).Amount;
                        //    //prereceiptPayment.OpenAmount = prereceiptPayment.Amount;
                        //    prereceiptPayment.Remarks = (bo as IReceiptRefundRequest).Remarks;
                        //    prereceiptPayment.AccountName = (bo as IReceiptRefundRequest).AccountName;
                        //    prereceiptPayment.OpeningBank = (bo as IReceiptRefundRequest).OpeningBank;
                        //    prereceiptPayment.BankAccount = (bo as IReceiptRefundRequest).BankAccount;

                        //    prereceiptPayment.CreatorId = (bo as IReceiptRefundRequest).CreatorId;
                        //    prereceiptPayment.CreateDate = (bo as IReceiptRefundRequest).CreateDate;

                        //    prereceiptPayment.BaseEntry = (bo as IReceiptRefundRequest).DocEntry;
                        //    prereceiptPayment.BaseType = "ReceiptRefundRequest";

                        //    var result = parser.Save<IReceiptRefund>(prereceiptPayment);
                        //    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                        //    // (bo as IReceiptRefundRequest).OpenAmount = 0;
                        //    (bo as IReceiptRefundRequest).DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                        //    (bo as IReceiptRefundRequest).Closed = Core.Data.Enumerator.emYesOrNo.Yes;

                        //    var resultRequest = parser.Save<IReceiptRefundRequest>((bo as IReceiptRefundRequest));
                        //    if (resultRequest.ResultFlag == false) throw new Exception(resultRequest.ResultMessage);
                        //}
                        //#endregion
                        break;

                    case "ReceiptPaymentRequest"://收款核销申请审批后处理
                        //#region 收款核销申请审批后处理
                        //if ((bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved)
                        //{
                            
                        //    var prereceiptPayment = new ReceiptPayment();
                        //    prereceiptPayment.BPCode = (bo as IReceiptPaymentRequest).BPCode;
                        //    prereceiptPayment.BPName = (bo as IReceiptPaymentRequest).BPName;
                        //    prereceiptPayment.Amount = (bo as IReceiptPaymentRequest).Amount;
                        //    prereceiptPayment.OpenAmount = prereceiptPayment.Amount;
                        //    prereceiptPayment.Remarks = (bo as IReceiptPaymentRequest).Remarks;
                        //    prereceiptPayment.IsInvoice = Core.Data.Enumerator.emYesOrNo.No;
                        //    foreach (var item in (bo as IReceiptPaymentRequest).ReceiptPaymentRequestLines)
                        //    {
                        //        ReceiptPaymentLine Rpq = new ReceiptPaymentLine();
                        //        Rpq.LineNum = item.LineNum;
                        //        Rpq.BaseType = item.BaseType;
                        //        Rpq.BaseEntry = item.BaseEntry;
                        //        Rpq.Total = item.Total;
                        //        Rpq.LineStatus = item.LineStatus;
                        //        Rpq.Remarks = item.Remarks;
                        //        prereceiptPayment.ReceiptPaymentLines.Add(Rpq);
                        //    }

                        //    prereceiptPayment.CreatorId = (bo as IReceiptPaymentRequest).CreatorId;
                        //    prereceiptPayment.CreateDate = (bo as IReceiptPaymentRequest).CreateDate;

                        //    prereceiptPayment.BaseEntry = (bo as IReceiptPaymentRequest).DocEntry;
                        //    prereceiptPayment.BaseType = "ReceiptPaymentRequest";

                        //    var result = parser.Save<IReceiptPayment>(prereceiptPayment);
                        //    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                        //    (bo as IReceiptPaymentRequest).OpenAmount = 0;
                        //    (bo as IReceiptPaymentRequest).DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                        //    (bo as IReceiptPaymentRequest).Closed = Core.Data.Enumerator.emYesOrNo.Yes;

                        //    var resultRequest = parser.Save<IReceiptPaymentRequest>((bo as IReceiptPaymentRequest));
                        //    if (resultRequest.ResultFlag == false) throw new Exception(resultRequest.ResultMessage);
                        //}
                        //#endregion
                        break;

                    case "ReceiptInvoiceRequest"://收款开票申请审批后处理
                        //#region 收款开票申请审批后处理
                        //if ((bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved)
                        //{
                        //    var prereceiptPayment = new ReceiptInvoice();
                        //    prereceiptPayment.BPCode = (bo as IReceiptInvoiceRequest).BPCode;
                        //    prereceiptPayment.Amount = (bo as IReceiptInvoiceRequest).Amount;
                        //    prereceiptPayment.VatType = (bo as IReceiptInvoiceRequest).VatType;
                        //    prereceiptPayment.InvoiceTitle = (bo as IReceiptInvoiceRequest).InvoiceTitle;
                        //    prereceiptPayment.TaxNo = (bo as IReceiptInvoiceRequest).TaxNo;
                        //    prereceiptPayment.OpenAmount = prereceiptPayment.Amount;
                        //    prereceiptPayment.BranchId = (bo as IReceiptInvoiceRequest).BranchId;
                        //    prereceiptPayment.Remarks = (bo as IReceiptInvoiceRequest).Remarks;
                        //    foreach (var item in (bo as IReceiptInvoiceRequest).ReceiptInvoiceRequestSources)
                        //    {
                        //        ReceiptInvoiceSource Riq = new ReceiptInvoiceSource();
                        //        Riq.LineNum = item.LineNum;
                        //        Riq.Remarks = item.Remarks;
                        //        Riq.BaseEntry = item.BaseEntry;
                        //        Riq.BaseType = item.BaseType;
                        //        Riq.Amount = item.Amount;
                        //        Riq.LineStatus = item.LineStatus;
                        //        prereceiptPayment.ReceiptInvoiceSources.Add(Riq);

                        //    }
                        //    prereceiptPayment.CreatorId = (bo as IReceiptInvoiceRequest).CreatorId;
                        //    prereceiptPayment.CreateDate = (bo as IReceiptInvoiceRequest).CreateDate;

                        //    prereceiptPayment.BaseEntry = (bo as IReceiptInvoiceRequest).DocEntry;
                        //    prereceiptPayment.BaseType = "ReceiptInvoiceRequest";

                        //    var result = parser.Save<IReceiptInvoice>(prereceiptPayment);
                        //    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                        //    (bo as IReceiptInvoiceRequest).OpenAmount = 0;
                        //    (bo as IReceiptInvoiceRequest).DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                        //    (bo as IReceiptInvoiceRequest).Closed = Core.Data.Enumerator.emYesOrNo.Yes;

                        //    var resultRequest = parser.Save<IReceiptInvoiceRequest>((bo as IReceiptInvoiceRequest));
                        //    if (resultRequest.ResultFlag == false) throw new Exception(resultRequest.ResultMessage);
                        //}
                        //#endregion
                        break;

                    default:
                        break;
                }
                //#region 预收款申请审批后处理
                //if ((bo as IField).ObjectType == "PreReceiptPaymentRequest")
                //{
                //    //审批通过
                //    if ((bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved)
                //    {
                //        var prereceiptPayment = new PreReceiptPayment();
                //        prereceiptPayment.BPCode = (bo as IPreReceiptPaymentRequest).BPCode;
                //        prereceiptPayment.Amount = (bo as IPreReceiptPaymentRequest).Amount;
                //        prereceiptPayment.OpenAmount = prereceiptPayment.Amount;
                //        prereceiptPayment.Remarks = (bo as IPreReceiptPaymentRequest).Remarks;

                //        prereceiptPayment.CreatorId = -1;
                //        prereceiptPayment.CreateDate = DateTime.Now;

                //        var result = parser.Save<IPreReceiptPayment>(prereceiptPayment);
                //        if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                //        (bo as IPreReceiptPaymentRequest).OpenAmount = 0;
                //        (bo as IPreReceiptPaymentRequest).DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                //        (bo as IPreReceiptPaymentRequest).Closed = Core.Data.Enumerator.emYesOrNo.Yes;

                //        var resultRequest = parser.Save<IPreReceiptPaymentRequest>((bo as IPreReceiptPaymentRequest));
                //        if (resultRequest.ResultFlag == false) throw new Exception(resultRequest.ResultMessage);
                //    }
                //}
                //#endregion
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

    }
}
