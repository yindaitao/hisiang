using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using SmartOffice.Models.Models;
using System;
using System.Collections.Generic;
using System.IO;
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
            //内部单据使用
            manager.ApproveNoticeInteralEvent += Manager_ApproveNoticeInteralEvent;
            //系统外部单据使用
            manager.ApproveNoticeExternalEvent += Manager_ApproveNoticeExternalEvent;
        }

        /// <summary>
        /// 此方法中，不需要考虑事务的问题，因为事项已在上游事件中处理
        /// 内部单据使用
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="bo"></param>
        private static void Manager_ApproveNoticeInteralEvent(BusinessObjectParser parser, object bo)
        {
            try
            {

                if (bo is IField)
                {
                    //系统内单据
                    switch ((bo as IField).ObjectType)
                    {
                        case "ReimbursementRequest"://费用报销
                            #region 费用报销
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as IReimbursementRequest);
                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IReimbursementRequest>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    var newObj = new Reimbursement();
                                    newObj.CreatorId = request.CreatorId;
                                    newObj.CreateDate = request.CreateDate;
                                    newObj.Remarks = request.Remarks;
                                    newObj.OperatingRemarks = request.OperatingRemarks;
                                    newObj.CompanyId = request.CompanyId;
                                    newObj.OrganizationCode = request.OrganizationCode;
                                    newObj.ApproveComments = request.ApproveComments;
                                    newObj.ApprovalCount = request.ApprovalCount;
                                    newObj.BaseType = request.ObjectType;
                                    newObj.BaseEntry = request.DocEntry.ToString();
                                    newObj.DocDate = request.DocDate;
                                    newObj._IsApproving = request._IsApproving;
                                    newObj.ReimbursementType = request.ReimbursementType;
                                    newObj.ShareType = request.ShareType;
                                    newObj.CostTypeCode = request.CostTypeCode;
                                    newObj.CostTypeType = request.CostTypeType;
                                    newObj.VehicleCode = request.VehicleCode;
                                    newObj.PayType = request.PayType;
                                    newObj.IsRepaymentBorrow = request.IsRepaymentBorrow;
                                    newObj.IsRepaymentPrepay = request.IsRepaymentPrepay;
                                    newObj.IsRepaymentCollect = request.IsRepaymentCollect;
                                    newObj.IsRepaymentAccountsPayable = request.IsRepaymentAccountsPayable;
                                    newObj.IsRepaymentReceive = request.IsRepaymentReceive;
                                    newObj.ReimbursementAmount = request.ReimbursementAmount;
                                    newObj.OpenReimbursementAmount = newObj.ReimbursementAmount;
                                    newObj.WriteOffAmount = request.WriteOffAmount;
                                    newObj.Amount = request.Amount;
                                    newObj.BPCode = request.BPCode;
                                    newObj.Bank = request.Bank;
                                    newObj.AccountCode = request.AccountCode;
                                    newObj.AccountName = request.AccountName;
                                    newObj.Currency = request.Currency;
                                    newObj.InvCompanyId = request.InvCompanyId;
                                    newObj.InvOrganizationCode = request.InvOrganizationCode;
                                    newObj.IsDepleteMangement = request.IsDepleteMangement;
                                    newObj.InvDate = request.InvDate;
                                    newObj.PersonName = request.PersonName;
                                    newObj.EmployeePersonId = request.EmployeePersonId;
                                    newObj.IsWaitInvoice = request.IsWaitInvoice;
                                    if (!string.IsNullOrEmpty(request.FixHandle)) {
                                        newObj.FixHandle = request.FixHandle;
                                    }
                                    //如果报销申请支付方式选择了“无需支付”，财务报销单从哪里付直接赋值“无需支付”
                                    if (request.PayType == SmartOffice.Enumerator.emPayType.NoPayment)
                                    {
                                        newObj.PaymentType = SmartOffice.Enumerator.emPaymentType.NoNeedPay;
                                    }

                                    #region 序列号
                                    var serial = new SerialNumberManager();
                                    var serialResult = serial.GetDocSerialNumber(newObj.ObjectType, parser);
                                    if (serialResult.RecordCount == 1)
                                    {
                                        newObj.DocNum = serialResult.data.ToString();
                                        var saveSerial = serial.SaveDocSerialNumber(parser, newObj.ObjectType, newObj.DocNum);
                                    }
                                    #endregion
                                    foreach (var oldLine in request.ReimbursementRequestLines)
                                    {
                                        var newLine = newObj.ReimbursementLines.New();
                                        newLine.LineNum = oldLine.LineNum;
                                        newLine.ReimbursementTypeCode = oldLine.ReimbursementTypeCode;
                                        newLine.Remarks = oldLine.Remarks;
                                        newLine.Amount = oldLine.Amount;
                                        newLine.Count = oldLine.Count;
                                        newLine.VatCode = oldLine.VatCode;
                                        newLine.VatRate = oldLine.VatRate;
                                        newLine.Currency = oldLine.Currency;
                                        newLine.ImgName = oldLine.ImgName;
                                        newLine.Imgs = oldLine.Imgs;
                                        newLine.InvoiceDate = oldLine.InvoiceDate;
                                        newLine.InvoiceNo = oldLine.InvoiceNo;
                                        newLine.InvoiceCode = oldLine.InvoiceCode;
                                        newLine.AmountBeforeVat = oldLine.AmountBeforeVat;
                                        newLine.AmountVat = oldLine.AmountVat;
                                        newLine.AssetCode = oldLine.AssetCode;
                                        newLine.AssetName = oldLine.AssetName;
                                    }
                                    //冲销明细----应付款
                                    foreach (var item in request.ReimbursementRequestAccountsPayableLines)
                                    {
                                        var newItem = newObj.ReimbursementAccountsPayableLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.OpenAmount = item.OpenAmount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                    }
                                    //冲销明细----借款
                                    foreach (var item in request.ReimbursementRequestRepaymentLines)
                                    {
                                        var newItem = newObj.ReimbursementRepaymentLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.OpenAmount = item.OpenAmount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                    }
                                    //冲销明细----预付款
                                    foreach (var item in request.ReimbursementRequestPrepaymentLines)
                                    {
                                        var newItem = newObj.ReimbursementPrepaymentLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.OpenAmount = item.OpenAmount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                    }
                                    //冲销明细---收款
                                    foreach (var item in request.ReimbursementRequestCollectionLines)
                                    {
                                        var newItem = newObj.ReimbursementCollectionLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.OpenAmount = item.OpenAmount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                    }
                                    //冲销明细---预收款
                                    foreach (var item in request.ReimbursementRequestAdvanceReceiveLines)
                                    {
                                        var newItem = newObj.ReimbursementAdvanceReceiveLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.OpenAmount = item.OpenAmount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                    }
                                    //分摊明细
                                    foreach (var item in request.ReimbursementRequestDividingLines)
                                    {
                                        var newItem = newObj.ReimbursementDividingLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.Count = item.Count;
                                        newItem.InvOrganizationCode = item.InvOrganizationCode;
                                        newItem.EmployeeId = item.EmployeeId;
                                        newItem.DocDate = item.DocDate;
                                    }
                                    foreach (var attLine in request.ReimbursementRequestAttLines)
                                    {
                                        var newAttLine = newObj.ReimbursementAttLines.New();
                                        newAttLine.LineNum = attLine.LineNum;
                                        newAttLine.Remarks = attLine.Remarks;
                                        newAttLine.ImgName = attLine.ImgName;
                                        newAttLine.Imgs = attLine.Imgs;
                                        newAttLine.UploadUserId = attLine.UploadUserId;
                                        newAttLine.UploadDate = attLine.UploadDate;
                                    }
                                    var result = parser.Save<IReimbursement>(newObj);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var request1 = (bo as IReimbursementRequest);
                                    request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IReimbursementRequest>(request1);
                                    if (result1.ResultFlag == false) throw new Exception(result1.ResultMessage);
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "BusinessTravelRequest"://差旅报销
                            #region 差旅报销
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as IBusinessTravelRequest);
                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IBusinessTravelRequest>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    var newObj = new BusinessTravel();
                                    newObj.CreatorId = request.CreatorId;
                                    newObj.CreateDate = request.CreateDate;
                                    newObj.Remarks = request.Remarks;
                                    newObj.CompanyId = request.CompanyId;
                                    newObj.OrganizationCode = request.OrganizationCode;
                                    newObj.ApproveComments = request.ApproveComments;
                                    newObj.ApprovalCount = request.ApprovalCount;
                                    newObj.BaseType = request.ObjectType;
                                    newObj.BaseEntry = request.DocEntry.ToString();
                                    newObj.DocDate = request.DocDate;
                                    newObj._IsApproving = request._IsApproving;
                                    newObj.ReimbursementType = request.ReimbursementType;
                                    newObj.ShareType = request.ShareType;
                                    newObj.CostTypeCode = request.CostTypeCode;
                                    newObj.CostTypeType = request.CostTypeType;
                                    newObj.EmployeePersonId = request.EmployeePersonId;
                                    newObj.PayType = request.PayType;
                                    newObj.IsRepaymentBorrow = request.IsRepaymentBorrow;
                                    newObj.IsRepaymentAccountsPayable = request.IsRepaymentAccountsPayable;
                                    newObj.ReimbursementAmount = request.ReimbursementAmount;
                                    newObj.WriteOffAmount = request.WriteOffAmount;
                                    newObj.Amount = request.Amount;
                                    newObj.Bank = request.Bank;
                                    newObj.AccountCode = request.AccountCode;
                                    newObj.AccountName = request.AccountName;
                                    newObj.Currency = request.Currency;
                                    newObj.InvCompanyId = request.InvCompanyId;
                                    newObj.InvOrganizationCode = request.InvOrganizationCode;

                                    newObj.Reasons = request.Reasons;
                                    newObj.Days = request.Days;
                                    //newObj.AllowanceAmount = request.AllowanceAmount;
                                    #region 序列号
                                    var serial = new SerialNumberManager();
                                    var serialResult = serial.GetDocSerialNumber(newObj.ObjectType, parser);
                                    if (serialResult.RecordCount == 1)
                                    {
                                        newObj.DocNum = serialResult.data.ToString();
                                        var saveSerial = serial.SaveDocSerialNumber(parser, newObj.ObjectType, newObj.DocNum);
                                    }
                                    #endregion
                                    foreach (var oldLine in request.BusinessTravelRequestLines)
                                    {
                                        var newLine = newObj.BusinessTravelLines.New();
                                        newLine.LineNum = oldLine.LineNum;
                                        newLine.Remarks = oldLine.Remarks;
                                        newLine.DetailType = oldLine.DetailType;
                                        newLine.DocDateStart = oldLine.DocDateStart;
                                        newLine.DocDateArrive = oldLine.DocDateArrive;
                                        newLine.StartPlace = oldLine.StartPlace;
                                        newLine.ArrivePlace = oldLine.ArrivePlace;
                                        newLine.TrafficType = oldLine.TrafficType;
                                        newLine.Amount = oldLine.Amount;
                                        newLine.Count = oldLine.Count;
                                        newLine.ReimbursementTypeCode = oldLine.ReimbursementTypeCode;
                                        newLine.VatCode = oldLine.VatCode;
                                        newLine.VatRate = oldLine.VatRate;
                                        newLine.Currency = oldLine.Currency;
                                        newLine.ImgName = oldLine.ImgName;
                                        newLine.Imgs = oldLine.Imgs;
                                        newLine.InvoiceDate = oldLine.InvoiceDate;
                                        newLine.InvoiceNo = oldLine.InvoiceNo;
                                        newLine.InvoiceCode = oldLine.InvoiceCode;
                                        newLine.AmountBeforeVat = oldLine.AmountBeforeVat;
                                        newLine.AmountVat = oldLine.AmountVat;
                                    }
                                    foreach (var item in request.BusinessTravelRequestRepaymentLines)//冲销明细
                                    {
                                        var newItem = newObj.BusinessTravelRepaymentLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                    }
                                    foreach (var item in request.BusinessTravelRequestDividingLines)//分摊明细
                                    {
                                        var newItem = newObj.BusinessTravelDividingLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.Count = item.Count;
                                        newItem.InvOrganizationCode = item.InvOrganizationCode;
                                        newItem.EmployeeId = item.EmployeeId;
                                        newItem.DocDate = item.DocDate;
                                    }
                                    foreach (var attLine in request.BusinessTravelRequestAttLines)
                                    {
                                        var newAttLine = newObj.BusinessTravelAttLines.New();
                                        newAttLine.LineNum = attLine.LineNum;
                                        newAttLine.Remarks = attLine.Remarks;
                                        newAttLine.ImgName = attLine.ImgName;
                                        newAttLine.Imgs = attLine.Imgs;
                                        newAttLine.UploadUserId = attLine.UploadUserId;
                                        newAttLine.UploadDate = attLine.UploadDate;
                                    }

                                    //冲销明细----应付款
                                    foreach (var item in request.BusinessTravelRequestAccountsPayableLines)
                                    {
                                        var newItem = newObj.BusinessTravelAccountsPayableLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.OpenAmount = item.OpenAmount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                    }
                                    var result = parser.Save<IBusinessTravel>(newObj);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var btr_request1 = (bo as IBusinessTravelRequest);
                                    btr_request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IBusinessTravelRequest>(btr_request1);
                                    if (result1.ResultFlag == false) throw new Exception(result1.ResultMessage);
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "BorrowRequest"://借款
                            #region 借款
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    //保存支出单
                                    IBorrowRequest borrowrequest = (bo as IBorrowRequest);
                                    borrowrequest.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    borrowrequest.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IBorrowRequest>(borrowrequest);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    Borrow borrow = new Borrow();
                                    borrow.DocNum = borrowrequest.DocNum;
                                    borrow.Amount = borrowrequest.Amount;
                                    borrow.BaseType = borrowrequest.ObjectType;
                                    borrow.BaseEntry = borrowrequest.DocEntry;
                                    borrow.CreateDate = borrowrequest.CreateDate;
                                    borrow.Creator = borrowrequest.Creator;
                                    borrow.CreatorId = borrowrequest.CreatorId;
                                    //borrow.isBack = borrowrequest.isBack;
                                    borrow.BackDate = borrowrequest.BackDate;
                                    borrow.CostTypeCode = borrowrequest.CostTypeCode;
                                    borrow.CostTypeName = borrowrequest.CostTypeName;
                                    //borrow.BackRemark = borrowrequest.BackRemark;
                                    borrow.CompanyId = borrowrequest.CompanyId;
                                    borrow.CompanyName = borrowrequest.CompanyName;
                                    borrow.InvCompanyId = borrowrequest.InvCompanyId;
                                    borrow.InvCompanyName = borrowrequest.InvCompanyName;
                                    borrow.InvOrganizationCode = borrowrequest.InvOrganizationCode;
                                    borrow.InvOrganizationName = borrowrequest.InvOrganizationName;
                                    borrow.OrganizationCode = borrowrequest.OrganizationCode;
                                    borrow.OrganizationName = borrowrequest.OrganizationName;
                                    borrow.Remarks = borrowrequest.Remarks;
                                    borrow.IsPettyCash = borrowrequest.IsPettyCash;
                                    borrow.PettyCashFromCode = borrowrequest.PettyCashFromCode;
                                    borrow.PettyCashFromName = borrowrequest.PettyCashFromName;
                                    borrow.PettyCashCode = borrowrequest.PettyCashCode;
                                    borrow.PettyCashName = borrowrequest.PettyCashName;
                                    //borrow.OpenAmount = borrowrequest.OpenAmount;
                                    //borrow.CloseAmount = borrowrequest.CloseAmount;
                                    borrow._IsApproving = borrowrequest._IsApproving;
                                    borrow.ApprovalCount = borrowrequest.ApprovalCount;
                                    //borrow.OriginalDocEntry = borrowrequest.OriginalDocEntry;
                                    if (borrowrequest.IsPettyCash == Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        borrow.PaymentType = SmartOffice.Enumerator.emPaymentType.Company;
                                    }
                                    #region 序列号
                                    var serial = new SerialNumberManager();
                                    var serialResult = serial.GetDocSerialNumber(borrow.ObjectType, parser);
                                    if (serialResult.RecordCount == 1)
                                    {
                                        borrow.DocNum = serialResult.data.ToString();
                                        var saveSerial = serial.SaveDocSerialNumber(parser, borrow.ObjectType, borrow.DocNum);
                                    }
                                    #endregion
                                    var result = parser.Save<Borrow>(borrow);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var request1 = (bo as IBorrowRequest);
                                    request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IBorrowRequest>(request1);
                                    if (result1.ResultFlag == false) throw new Exception(result1.ResultMessage);
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "RepaymentRequest"://还款
                            #region 还款
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    //保存还款单
                                    IRepaymentRequest repaymentrequest = (bo as IRepaymentRequest);
                                    repaymentrequest.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    repaymentrequest.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IRepaymentRequest>(repaymentrequest);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    Repayment repayment = new Repayment();
                                    repayment.DocNum = repaymentrequest.DocNum;
                                    repayment.Amount = repaymentrequest.Amount;
                                    repayment.BaseType = repaymentrequest.ObjectType;
                                    repayment.BaseEntry = repaymentrequest.DocEntry.ToString();
                                    repayment.CreateDate = repaymentrequest.CreateDate;
                                    repayment.Creator = repaymentrequest.Creator;
                                    repayment.CreatorId = repaymentrequest.CreatorId;
                                    repayment.DocDate = repaymentrequest.DocDate;
                                    repayment.RePayType = repaymentrequest.RePayType;
                                    //repayment.RepaymentAmount = repaymentrequest.RepaymentAmount;
                                    repayment.OrganizationCode = repaymentrequest.OrganizationCode;
                                    repayment.OrganizationName = repaymentrequest.OrganizationName;
                                    repayment.InvOrganizationCode = repaymentrequest.InvOrganizationCode;
                                    repayment.InvOrganizationName = repaymentrequest.InvOrganizationName;
                                    repayment.InvCompanyId = repaymentrequest.InvCompanyId;
                                    repayment.InvCompanyName = repaymentrequest.InvCompanyName;
                                    repayment.CompanyId = repaymentrequest.CompanyId;
                                    repayment.OrganizationCode = repaymentrequest.OrganizationCode;
                                    repayment.OrganizationName = repaymentrequest.OrganizationName;
                                    repayment.Remarks = repaymentrequest.Remarks;
                                    repayment._IsApproving = repaymentrequest._IsApproving;
                                    repayment.ApprovalCount = repaymentrequest.ApprovalCount;
                                    repayment.Attachments = repaymentrequest.Attachments;
                                    #region 序列号
                                    var serial = new SerialNumberManager();
                                    var serialResult = serial.GetDocSerialNumber(repayment.ObjectType, parser);
                                    if (serialResult.RecordCount == 1)
                                    {
                                        repayment.DocNum = serialResult.data.ToString();
                                        var saveSerial = serial.SaveDocSerialNumber(parser, repayment.ObjectType, repayment.DocNum);
                                    }
                                    #endregion
                                    foreach (var item in repaymentrequest.RepaymentRequestLines)//还款明细
                                    {
                                        var newItem = repayment.RepaymentLines.New();
                                        newItem.DocEntry = item.DocEntry;
                                        newItem.LineNum = item.LineNum;
                                        //newItem.ObjType = item.ObjectType;
                                        //newItem.VisOrder = item.VisibleOrder;
                                        //newItem.Version = item.Version;
                                        newItem.Remarks = item.Remarks;
                                        newItem.LineStatus = item.LineStatus;
                                        newItem.Closed = item.Closed;
                                        newItem.Canceled = item.Canceled;
                                        newItem.Amount = item.Amount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                        //newItem.BorrowReason = item.BorrowReason;
                                        //newItem.BorrowRequestDocEntry = item.BorrowRequestDocEntry;
                                        //newItem.LastAmount = item.LastAmount;
                                        //newItem.RepaymentAmount = item.RepaymentAmount;
                                        newItem.TotalAmount = item.TotalAmount;
                                    }
                                    var result = parser.Save<Repayment>(repayment);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var request1 = (bo as IRepaymentRequest);
                                    request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IRepaymentRequest>(request1);
                                    if (result1.ResultFlag == false) throw new Exception(result1.ResultMessage);
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "DepleteDetails"://消耗申请
                            #region 消耗申请
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    #region 回写消耗单
                                    var cri = new Criteria();
                                    var con = cri.Conditions.New();
                                    con.FieldName = "DocEntry";
                                    con.Operation = emOperateSymbol.EQUAL;
                                    con.ConditionValue = (bo as IDepleteDetails).BaseEntry;
                                    var result = parser.Search<IDeplete>(cri);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    var deplete = result.BusinessObjects.FirstOrDefault();
                                    if (deplete.AdvanceType == SmartOffice.Enumerator.emAdvanceType.Amount)
                                    {
                                        deplete.OpenAmount -= (bo as IDepleteDetails).AmountOrQuantity;
                                        if (deplete.OpenAmount < 0) throw new Exception("申请单的金额已大于消耗单的未清金额");
                                        if (deplete.OpenAmount == 0)
                                        {
                                            deplete.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                            deplete.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                        }
                                    }
                                    else
                                    {
                                        deplete.OpenQuantity -= (bo as IDepleteDetails).AmountOrQuantity;
                                        if (deplete.OpenQuantity < 0) throw new Exception("申请单的数量已大于消耗单的未清数量");
                                        if (deplete.OpenQuantity == 0)
                                        {
                                            deplete.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                            deplete.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                        }
                                    }
                                    var resultSave = parser.Save<IDeplete>(deplete);
                                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                                    #endregion
                                    (bo as IDepleteDetails).Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    (bo as IDepleteDetails).DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    break;
                            }
                            #endregion
                            break;
                        case "PaymentRequest"://付款申请
                            #region 付款申请
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as IPaymentRequest);
                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IPaymentRequest>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    var newObj = new Payment();
                                    newObj.CreatorId = request.CreatorId;
                                    newObj.CreateDate = request.CreateDate;
                                    newObj.Remarks = request.Remarks;
                                    newObj.CompanyId = request.CompanyId;
                                    newObj.InvOrganizationCode = request.InvOrganizationCode;
                                    newObj.ApproveComments = request.ApproveComments;
                                    newObj.ApprovalCount = request.ApprovalCount;
                                    newObj.BaseType = request.ObjectType;
                                    newObj.BaseEntry = request.DocEntry.ToString();
                                    newObj.DocDate = request.DocDate;
                                    newObj.ReimbursementType = request.ReimbursementType;
                                    newObj.Attachments = request.Attachments;
                                    newObj.ShareType = request.ShareType;
                                    newObj.CostTypeCode = request.CostTypeCode;
                                    newObj.CostTypeType = request.CostTypeType;
                                    newObj.PayType = request.PayType;
                                    //newObj.PaymentCode = request.PaymentName;
                                    //newObj.PaymentName = request.PaymentName;
                                    newObj.Amount = request.Amount;
                                    newObj.BPCode = request.BPCode;
                                    newObj.Bank = request.Bank;
                                    newObj.AccountCode = request.AccountCode;
                                    newObj.AccountName = request.AccountName;
                                    newObj.Currency = request.Currency;
                                    newObj.InvCompanyId = request.InvCompanyId;
                                    newObj.InvOrganizationCode = request.InvOrganizationCode;
                                    newObj.Invoice = request.Invoice;
                                    newObj.InvoiceFirst = request.InvoiceFirst;

                                    newObj.VatCode = request.VatCode;
                                    newObj.VatName = request.VatName;
                                    newObj.VatRate = request.VatRate;
                                    newObj.InvoiceDate = request.InvoiceDate;
                                    newObj.InvoiceNo = request.InvoiceNo;
                                    newObj.InvoiceQty = request.InvoiceQty;
                                    newObj.Enclosure = request.Enclosure;
                                    newObj.EnclosureName = request.EnclosureName;
                                    newObj.IsWaitInvoice = request.IsWaitInvoice;
                                    newObj.OtherTip = request.OtherTip;
                                    newObj.EmployeePersonId = request.EmployeePersonId;
                                    newObj.FcMoney = request.FcMoney;
                                    newObj.FcCurrency = request.FcCurrency;
                                    newObj.ExchRate = request.ExchRate;
                                    newObj.ExchangeLoss = request.ExchangeLoss;
                                    newObj.IsRepaymentAccountsPayable = request.IsRepaymentAccountsPayable;
                                    #region 序列号
                                    var serial = new SerialNumberManager();
                                    var serialResult = serial.GetDocSerialNumber("FK", parser);
                                    if (serialResult.RecordCount == 1)
                                    {
                                        newObj.DocNum = serialResult.data.ToString();
                                        var saveSerial = serial.SaveDocSerialNumber(parser, "FK", newObj.DocNum);
                                    }
                                    #endregion
                                    foreach (var oldLine in request.PaymentRequestDetailLines)
                                    {
                                        var newLine = newObj.PaymentDetailLines.New();
                                        newLine.LineNum = oldLine.LineNum;
                                        newLine.ReimbursementTypeCode = oldLine.ReimbursementTypeCode;
                                        newLine.Remarks = oldLine.Remarks;
                                        newLine.Amount = oldLine.Amount;
                                        newLine.Count = oldLine.Count;
                                        newLine.VatCode = oldLine.VatCode;
                                        newLine.VatRate = oldLine.VatRate;
                                        newLine.Currency = oldLine.Currency;
                                        newLine.ImgName = oldLine.ImgName;
                                        newLine.Imgs = oldLine.Imgs;
                                        newLine.InvoiceDate = oldLine.InvoiceDate;
                                        newLine.InvoiceNo = oldLine.InvoiceNo;
                                        newLine.InvoiceCode = oldLine.InvoiceCode;
                                        newLine.AmountBeforeVat = oldLine.AmountBeforeVat;
                                        newLine.AmountVat = oldLine.AmountVat;
                                    }
                                    foreach (var item in request.PaymentRequestDividingLines)//分摊明细
                                    {
                                        var newItem = newObj.PaymentDividingLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.Count = item.Count;
                                        newItem.InvOrganizationCode = item.InvOrganizationCode;
                                        newItem.EmployeeId = item.EmployeeId;
                                        newItem.DocDate = item.DocDate;
                                    }
                                    foreach (var attLine in request.PaymentRequestAttLines)
                                    {
                                        var newAttLine = newObj.PaymentAttLines.New();
                                        newAttLine.LineNum = attLine.LineNum;
                                        newAttLine.Remarks = attLine.Remarks;
                                        newAttLine.ImgName = attLine.ImgName;
                                        newAttLine.Imgs = attLine.Imgs;
                                        newAttLine.UploadUserId = attLine.UploadUserId;
                                        newAttLine.UploadDate = attLine.UploadDate;
                                    }

                                    //冲销明细----应付款
                                    foreach (var item in request.PaymentRequestAccountsPayableLines)
                                    {
                                        var newItem = newObj.PaymentAccountsPayableLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.OpenAmount = item.OpenAmount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                    }
                                    var result = parser.Save<IPayment>(newObj);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var request1 = (bo as IPaymentRequest);
                                    request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IPaymentRequest>(request1);
                                    if (result1.ResultFlag == false) throw new Exception(result1.ResultMessage);
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "PePrePaymentRequest"://预付款申请
                            #region 预付款申请
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as IPePrePaymentRequest);
                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IPePrePaymentRequest>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    var newObj = new PePrePayment();
                                    newObj.CreatorId = request.CreatorId;
                                    newObj.CreateDate = request.CreateDate;
                                    newObj.Remarks = request.Remarks;
                                    newObj.CompanyId = request.CompanyId;
                                    newObj.InvOrganizationCode = request.InvOrganizationCode;
                                    newObj.ApproveComments = request.ApproveComments;
                                    newObj.ApprovalCount = request.ApprovalCount;
                                    newObj.BaseType = request.ObjectType;
                                    newObj.BaseEntry = request.DocEntry.ToString();
                                    newObj.DocDate = request.DocDate;
                                    newObj.Attachments = request.Attachments;
                                    newObj.CostTypeCode = request.CostTypeCode;
                                    newObj.CostTypeType = request.CostTypeType;
                                    newObj.PayType = request.PayType;
                                    //newObj.PaymentCode = request.PaymentName;
                                    //newObj.PaymentName = request.PaymentName;
                                    newObj.Amount = request.Amount;
                                    newObj.BPCode = request.BPCode;
                                    newObj.Bank = request.Bank;
                                    newObj.AccountCode = request.AccountCode;
                                    newObj.AccountName = request.AccountName;
                                    newObj.Currency = request.Currency;
                                    newObj.InvCompanyId = request.InvCompanyId;
                                    newObj.InvOrganizationCode = request.InvOrganizationCode;
                                    newObj.OtherTip = request.OtherTip;
                                    newObj.OpenAmount = request.Amount;
                                    newObj.OpenCollAmount = request.Amount;
                                    newObj.IsRepaymentAccountsPayable = request.IsRepaymentAccountsPayable;
                                    #region 序列号
                                    var serial = new SerialNumberManager();
                                    var serialResult = serial.GetDocSerialNumber("PY", parser);
                                    if (serialResult.RecordCount == 1)
                                    {
                                        newObj.DocNum = serialResult.data.ToString();
                                        var saveSerial = serial.SaveDocSerialNumber(parser, "PY", newObj.DocNum);
                                    }
                                    #endregion

                                    //冲销明细----应付款
                                    foreach (var item in request.PePrePaymentRequestAccountsPayableLines)
                                    {
                                        var newItem = newObj.PePrePaymentAccountsPayableLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.OpenAmount = item.OpenAmount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                    }
                                    var result = parser.Save<IPePrePayment>(newObj);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var request1 = (bo as IPePrePaymentRequest);
                                    request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IPePrePaymentRequest>(request1);
                                    if (result1.ResultFlag == false) throw new Exception(result1.ResultMessage);
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "PurchaseOrder"://采购申请
                            #region 采购申请
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as IPurchaseOrder);
                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IPurchaseOrder>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    var newObj = new PurchasePayment();
                                    newObj.CreatorId = request.CreatorId;
                                    newObj.CreateDate = request.CreateDate;
                                    newObj.Remarks = request.Remarks;
                                    newObj.CompanyId = request.CompanyId;
                                    newObj.InvOrganizationCode = request.InvOrganizationCode;
                                    newObj.ApproveComments = request.ApproveComments;
                                    newObj.ApprovalCount = request.ApprovalCount;
                                    newObj.BaseType = request.ObjectType;
                                    newObj.BaseEntry = request.DocEntry.ToString();
                                    newObj.DocDate = request.DocDate;
                                    newObj.Attachments = request.Attachments;
                                    newObj.CostTypeCode = request.CostTypeCode;
                                    newObj.CostTypeType = request.CostTypeType;
                                    newObj.PayType = request.PayType;
                                    newObj.Amount = request.Amount;
                                    newObj.BPCode = request.BPCode;
                                    newObj.Bank = request.Bank;
                                    newObj.AccountCode = request.AccountCode;
                                    newObj.AccountName = request.AccountName;
                                    newObj.Currency = request.Currency;
                                    newObj.InvCompanyId = request.InvCompanyId;
                                    newObj.InvOrganizationCode = request.InvOrganizationCode;
                                    newObj.OtherTip = request.OtherTip;
                                    #region 序列号
                                    var serial = new SerialNumberManager();
                                    var serialResult = serial.GetDocSerialNumber("CG", parser);
                                    if (serialResult.RecordCount == 1)
                                    {
                                        newObj.DocNum = serialResult.data.ToString();
                                        var saveSerial = serial.SaveDocSerialNumber(parser, "CG", newObj.DocNum);
                                    }
                                    #endregion

                                    //采购明细
                                    foreach (var item in request.PurchaseOrderLines)
                                    {
                                        var newItem = newObj.PurchasePaymentLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.AmountBeforeVat = item.AmountBeforeVat;
                                        newItem.AmountVat = item.AmountVat;
                                        newItem.AmountTotal = item.AmountTotal;
                                        newItem.ItemCode = item.ItemCode;
                                        newItem.ItemName = item.ItemName;
                                        newItem.Qty = item.Qty;
                                        newItem.VatRate = item.VatRate;
                                        newItem.VatCode = item.VatCode;
                                    }
                                    var result = parser.Save<IPurchasePayment>(newObj);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var request1 = (bo as IPurchaseOrder);
                                    request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IPurchaseOrder>(request1);
                                    if (result1.ResultFlag == false) throw new Exception(result1.ResultMessage);
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "Leave"://请假
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as ILeave);
                                    #region 如果已经作废就不用再审批
                                    if (request.Canceled == Core.Data.Enumerator.emYesOrNo.Yes || request.ISHRCancel == Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        var _criAPN = new Criteria();
                                        var _conAPN = _criAPN.Conditions.New();
                                        _conAPN.FieldName = "DocEntry";
                                        _conAPN.Operation = emOperateSymbol.EQUAL;
                                        _conAPN.ConditionValue = request.ApproveNoteEntry;
                                        _conAPN.Relationship = Relationship.AND;
                                        _conAPN = _criAPN.Conditions.New();
                                        _conAPN.FieldName = "BusinessOrderNo";
                                        _conAPN.Operation = emOperateSymbol.EQUAL;
                                        _conAPN.ConditionValue = request.DocEntry;
                                        var _retAPN = parser.Search<ApprovalOrder>(_criAPN);
                                        if (_retAPN.ResultFlag)
                                        {
                                            var etyAPN = _retAPN.BusinessObjects.FirstOrDefault();
                                            if (!string.IsNullOrEmpty(etyAPN.DocEntry.ToString()))
                                            {
                                                etyAPN.UIStatus = MagicBoxEnumerator.emUIStatus.Modify;
                                                etyAPN.Canceled = Core.Data.Enumerator.emYesOrNo.Yes;
                                                parser.Save<ApprovalOrder>(etyAPN);
                                            }
                                        }
                                        throw new Exception("已作废无需审批,请刷新列表继续其他审批");
                                    }
                                    #endregion

                                    #region 存休减量处理
                                    if (request.IsChangeShifts == Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        var cri = new Criteria();
                                        var con = cri.Conditions.New();
                                        con.FieldName = "UserId";
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = request.CreatorId;
                                        con.Relationship = Relationship.AND;
                                        con = cri.Conditions.New();
                                        con.FieldName = "Canceled";
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = "N";
                                        con.Relationship = Relationship.AND;
                                        con = cri.Conditions.New();
                                        con.FieldName = "CompanyId";
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = request.CompanyId;
                                        var arhRet = parser.Search<AvailableRemainHoliday>(cri);
                                        if (!arhRet.ResultFlag)
                                        {
                                            throw new Exception("存量表查询时异常," + arhRet.ResultMessage.ToString());
                                        }
                                        if (arhRet.BusinessObjects.FirstOrDefault() == null)
                                        {
                                            //创建一条记录
                                            throw new Exception("当前申请人【" + request.Creator + "】无存休,无法通过审批");
                                        }
                                        if (arhRet.BusinessObjects.FirstOrDefault() != null)
                                        {
                                            //更新一条记录
                                            var arhEntity = arhRet.BusinessObjects.FirstOrDefault();
                                            if (request.LeaveHours > arhEntity.RemainValue)
                                            {
                                                throw new Exception("请假时长大于存休时长,不允许通过审核");
                                            }
                                            arhEntity.RemainValue = arhEntity.RemainValue - request.LeaveHours;
                                            arhEntity.UpdatorId = request.UpdatorId;
                                            arhEntity.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                                            var arhUpdateRet = parser.Save<AvailableRemainHoliday>(arhEntity);
                                            if (!arhUpdateRet.ResultFlag)
                                            {
                                                throw new Exception("更新存量表时异常,信息:" + arhUpdateRet.ResultMessage.ToString());
                                            }
                                        }
                                    }
                                    #endregion

                                    #region 申请单处理
                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<ILeave>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    #endregion

                                    #region 系统初始化表
                                    var initCri = new Criteria();
                                    var initCon = initCri.Conditions.New();
                                    initCon.FieldName = "CompanyId";
                                    initCon.Operation = emOperateSymbol.EQUAL;
                                    initCon.ConditionValue = request.CompanyId;
                                    initCon.Relationship = Relationship.AND;
                                    initCon = initCri.Conditions.New();
                                    initCon.FieldName = "Activated";
                                    initCon.Operation = emOperateSymbol.EQUAL;
                                    initCon.ConditionValue = "Y";
                                    var retInit = parser.Search<Initialize>(initCri);
                                    if (!retInit.ResultFlag)
                                    {
                                        throw new Exception("查询系统初始化表异常，" + retInit.ResultMessage.ToString());
                                    }
                                    var initEntity = retInit.BusinessObjects.FirstOrDefault();
                                    if (initEntity == null || string.IsNullOrEmpty(initEntity.Day.ToString()) || initEntity.Day <= 0)
                                    {
                                        throw new Exception("初始表中每天工作时长数据异常");
                                    }
                                    #endregion

                                    #region 只有带薪假才进行计算，存量减少
                                    var criHT = new Criteria();
                                    var conHT = criHT.Conditions.New();
                                    conHT.FieldName = "Activated";
                                    conHT.Operation = emOperateSymbol.EQUAL;
                                    conHT.ConditionValue = "Y";
                                    conHT.Relationship = Relationship.AND;
                                    conHT = criHT.Conditions.New();
                                    conHT.FieldName = "Code";
                                    conHT.Operation = emOperateSymbol.EQUAL;
                                    conHT.ConditionValue = request.HolidayType;
                                    conHT.Relationship = Relationship.AND;
                                    conHT = criHT.Conditions.New();
                                    conHT.FieldName = "CompanyId";
                                    conHT.Operation = emOperateSymbol.EQUAL;
                                    conHT.ConditionValue = request.CompanyId;
                                    var retHT = parser.Search<HolidayType>(criHT);
                                    if (!retHT.ResultFlag)
                                    {
                                        throw new Exception("查询假期类型异常," + retHT.ResultMessage.ToString());
                                    }
                                    var entityHT = retHT.BusinessObjects.FirstOrDefault();
                                    if (entityHT == null || string.IsNullOrEmpty(entityHT.Code))
                                    {
                                        throw new Exception(request.HolidayTypeName + "对象为空");
                                    }
                                    if (entityHT.isSalary == Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        #region 剩余假期计算(剩余量减去本次请假总量)
                                        var cri2 = new Criteria();
                                        var con2 = cri2.Conditions.New();
                                        con2.FieldName = "UserId";
                                        con2.Operation = emOperateSymbol.EQUAL;
                                        con2.ConditionValue = request.CreatorId;
                                        con2.Relationship = Relationship.AND;
                                        con2 = cri2.Conditions.New();
                                        con2.FieldName = "Year";
                                        con2.Operation = emOperateSymbol.EQUAL;
                                        con2.ConditionValue = DateTime.Now.Year.ToString();
                                        con2.Relationship = Relationship.AND;
                                        con2 = cri2.Conditions.New();
                                        con2.FieldName = "HolidayType";
                                        con2.Operation = emOperateSymbol.EQUAL;
                                        con2.ConditionValue = request.HolidayType;
                                        con2.Relationship = Relationship.AND;
                                        con2 = cri2.Conditions.New();
                                        con2.FieldName = "CompanyId";
                                        con2.Operation = emOperateSymbol.EQUAL;
                                        con2.ConditionValue = request.CompanyId;
                                        var arhRet2 = parser.Search<RemainSalaryHolidayLog>(cri2);
                                        if (!arhRet2.ResultFlag)
                                        {
                                            throw new Exception("假期剩余表查询时异常," + arhRet2.ResultMessage.ToString());
                                        }
                                        if (arhRet2.BusinessObjects.FirstOrDefault() == null)
                                        {
                                            //创建一条记录
                                            throw new Exception("无法通过审批,原因:当前申请人【" + request.Creator + "】无剩余假期。或者请先维护假期剩余,或者联系HR");
                                        }
                                        if (arhRet2.BusinessObjects.FirstOrDefault() != null)
                                        {
                                            //更新一条记录
                                            var arhEntity2 = arhRet2.BusinessObjects.FirstOrDefault();

                                            //换算成统一单位进行比较、增减
                                            #region 单位换算
                                            var clRemain = arhEntity2.RemainNum;
                                            var rqRemain = 0.0m;
                                            if (arhEntity2.UnitText == SmartOffice.Enumerator.emUnitText.Hour && request.LeaveHoursText == SmartOffice.Enumerator.emLeaveDate.Hour)
                                            {
                                                rqRemain = request.LeaveHours;
                                            }
                                            if (arhEntity2.UnitText == SmartOffice.Enumerator.emUnitText.Hour && request.LeaveHoursText == SmartOffice.Enumerator.emLeaveDate.Day)
                                            {
                                                rqRemain = request.LeaveHours * initEntity.Day;
                                            }
                                            if (arhEntity2.UnitText == SmartOffice.Enumerator.emUnitText.Day && request.LeaveHoursText == SmartOffice.Enumerator.emLeaveDate.Hour)
                                            {
                                                rqRemain = request.LeaveHours / initEntity.Day;
                                            }
                                            if (arhEntity2.UnitText == SmartOffice.Enumerator.emUnitText.Day && request.LeaveHoursText == SmartOffice.Enumerator.emLeaveDate.Day)
                                            {
                                                rqRemain = request.LeaveHours;
                                            }
                                            #endregion

                                            if (rqRemain > clRemain)
                                            {
                                                throw new Exception("请假时长大于剩余可用时长,不允许通过审核");
                                            }
                                            arhEntity2.RemainNum = clRemain - rqRemain;                         /*存量-申请量*/
                                            arhEntity2.UpdatorId = request.UpdatorId;
                                            arhEntity2.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                                            var arhUpdateRet2 = parser.Save<RemainSalaryHolidayLog>(arhEntity2);
                                            if (!arhUpdateRet2.ResultFlag)
                                            {
                                                throw new Exception("更新存量表时异常,信息:" + arhUpdateRet2.ResultMessage.ToString());
                                            }
                                        }
                                        #endregion
                                    }
                                    #endregion
                                    break;
                                #region 审批拒绝代码注释
                                //case Core.Data.Enumerator.emApproveStatus.Rejected:
                                //    var request1 = (bo as ILeave);
                                //    #region 存休加量处理
                                //    if (request1.IsChangeShifts == Core.Data.Enumerator.emYesOrNo.Yes)
                                //    {
                                //        var cri = new Criteria();
                                //        var con = cri.Conditions.New();
                                //        con.FieldName = "UserId";
                                //        con.Operation = emOperateSymbol.EQUAL;
                                //        con.ConditionValue = request1.CreatorId;
                                //        con.Relationship = Relationship.AND;
                                //        con = cri.Conditions.New();
                                //        con.FieldName = "Canceled";
                                //        con.Operation = emOperateSymbol.EQUAL;
                                //        con.ConditionValue = "N";
                                //        con.Relationship = Relationship.AND;
                                //        con = cri.Conditions.New();
                                //        con.FieldName = "CompanyId";
                                //        con.Operation = emOperateSymbol.EQUAL;
                                //        con.ConditionValue = request1.CompanyId;
                                //        var arhRet = parser.Search<AvailableRemainHoliday>(cri);
                                //        if (!arhRet.ResultFlag)
                                //        {
                                //            throw new Exception("存量表查询时异常," + arhRet.ResultMessage.ToString());
                                //        }
                                //        if (arhRet.BusinessObjects.FirstOrDefault() == null)
                                //        {
                                //            //创建一条记录
                                //            throw new Exception("当前申请人【" + request1.Creator + "】无存休,无法通过审批");
                                //        }
                                //        if (arhRet.BusinessObjects.FirstOrDefault() != null)
                                //        {
                                //            //更新一条记录
                                //            var arhEntity = arhRet.BusinessObjects.FirstOrDefault();
                                //            arhEntity.RemainValue = arhEntity.RemainValue + request1.LeaveHours;
                                //            arhEntity.UpdatorId = request1.UpdatorId;
                                //            arhEntity.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                                //            var arhUpdateRet = parser.Save<AvailableRemainHoliday>(arhEntity);
                                //            if (!arhUpdateRet.ResultFlag)
                                //            {
                                //                throw new Exception("更新存量表时异常,信息:" + arhUpdateRet.ResultMessage.ToString());
                                //            }
                                //        }
                                //    }
                                //    #endregion

                                //    #region 剩余假期计算(剩余量加本次请假总量)
                                //    var cri1 = new Criteria();
                                //    var con1 = cri1.Conditions.New();
                                //    con1.FieldName = "UserId";
                                //    con1.Operation = emOperateSymbol.EQUAL;
                                //    con1.ConditionValue = request1.CreatorId;
                                //    con1.Relationship = Relationship.AND;
                                //    con1 = cri1.Conditions.New();
                                //    con1.FieldName = "Year";
                                //    con1.Operation = emOperateSymbol.EQUAL;
                                //    con1.ConditionValue = new DateTime().Year.ToString();
                                //    con1.Relationship = Relationship.AND;
                                //    con1 = cri1.Conditions.New();
                                //    con1.FieldName = "HolidayType";
                                //    con1.Operation = emOperateSymbol.EQUAL;
                                //    con1.ConditionValue = request1.HolidayType;
                                //    con1.Relationship = Relationship.AND;
                                //    con1 = cri1.Conditions.New();
                                //    con1.FieldName = "CompanyId";
                                //    con1.Operation = emOperateSymbol.EQUAL;
                                //    con1.ConditionValue = request1.CompanyId;
                                //    var arhRet1 = parser.Search<RemainSalaryHolidayLog>(cri1);
                                //    if (!arhRet1.ResultFlag)
                                //    {
                                //        throw new Exception("假期剩余表查询时异常," + arhRet1.ResultMessage.ToString());
                                //    }
                                //    if (arhRet1.BusinessObjects.FirstOrDefault() == null)
                                //    {
                                //        //创建一条记录
                                //        throw new Exception("无法通过审批,原因:当前申请人【" + request1.Creator + "】无剩余假期。或者请先维护假期剩余,或者联系HR");
                                //    }
                                //    if (arhRet1.BusinessObjects.FirstOrDefault() != null)
                                //    {
                                //        //更新一条记录
                                //        var arhEntity1 = arhRet1.BusinessObjects.FirstOrDefault();
                                //        arhEntity1.RemainNum = arhEntity1.RemainNum + request1.LeaveHours;
                                //        arhEntity1.UpdatorId = request1.UpdatorId;
                                //        arhEntity1.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                                //        var arhUpdateRet1 = parser.Save<RemainSalaryHolidayLog>(arhEntity1);
                                //        if (!arhUpdateRet1.ResultFlag)
                                //        {
                                //            throw new Exception("更新存量表时异常,信息:" + arhUpdateRet1.ResultMessage.ToString());
                                //        }
                                //    }
                                //    #endregion
                                //    break;
                                #endregion
                                default:
                                    break;
                            }
                            break;
                        case "Goout"://外出
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as IGoout);
                                    #region 如果已经作废就不用再审批
                                    if (request.Canceled == Core.Data.Enumerator.emYesOrNo.Yes || request.ISHRCancel == Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        var _criAPN = new Criteria();
                                        var _conAPN = _criAPN.Conditions.New();
                                        _conAPN.FieldName = "DocEntry";
                                        _conAPN.Operation = emOperateSymbol.EQUAL;
                                        _conAPN.ConditionValue = request.ApproveNoteEntry;
                                        _conAPN.Relationship = Relationship.AND;
                                        _conAPN = _criAPN.Conditions.New();
                                        _conAPN.FieldName = "BusinessOrderNo";
                                        _conAPN.Operation = emOperateSymbol.EQUAL;
                                        _conAPN.ConditionValue = request.DocEntry;
                                        var _retAPN = parser.Search<ApprovalOrder>(_criAPN);
                                        if (_retAPN.ResultFlag)
                                        {
                                            var etyAPN = _retAPN.BusinessObjects.FirstOrDefault();
                                            if (!string.IsNullOrEmpty(etyAPN.DocEntry.ToString()))
                                            {
                                                etyAPN.UIStatus = MagicBoxEnumerator.emUIStatus.Modify;
                                                etyAPN.Canceled = Core.Data.Enumerator.emYesOrNo.Yes;
                                                parser.Save<ApprovalOrder>(etyAPN);
                                            }
                                        }
                                        throw new Exception("已作废无需审批,请刷新列表继续其他审批");
                                    }
                                    #endregion


                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IGoout>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    break;
                                default:
                                    break;
                            }
                            break;
                        case "Trip"://出差
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as ITrip);
                                    #region 如果已经作废就不用再审批
                                    if (request.Canceled == Core.Data.Enumerator.emYesOrNo.Yes || request.ISHRCancel == Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        var _criAPN = new Criteria();
                                        var _conAPN = _criAPN.Conditions.New();
                                        _conAPN.FieldName = "DocEntry";
                                        _conAPN.Operation = emOperateSymbol.EQUAL;
                                        _conAPN.ConditionValue = request.ApproveNoteEntry;
                                        _conAPN.Relationship = Relationship.AND;
                                        _conAPN = _criAPN.Conditions.New();
                                        _conAPN.FieldName = "BusinessOrderNo";
                                        _conAPN.Operation = emOperateSymbol.EQUAL;
                                        _conAPN.ConditionValue = request.DocEntry;
                                        var _retAPN = parser.Search<ApprovalOrder>(_criAPN);
                                        if (_retAPN.ResultFlag)
                                        {
                                            var etyAPN = _retAPN.BusinessObjects.FirstOrDefault();
                                            if (!string.IsNullOrEmpty(etyAPN.DocEntry.ToString()))
                                            {
                                                etyAPN.UIStatus = MagicBoxEnumerator.emUIStatus.Modify;
                                                etyAPN.Canceled = Core.Data.Enumerator.emYesOrNo.Yes;
                                                parser.Save<ApprovalOrder>(etyAPN);
                                            }
                                        }
                                        throw new Exception("已作废无需审批,请刷新列表继续其他审批");
                                    }
                                    #endregion

                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<ITrip>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    break;
                                default:
                                    break;
                            }
                            break;
                        case "ExtraWork"://加班
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as IExtraWork);
                                    #region 如果已经作废就不用再审批
                                    if (request.Canceled == Core.Data.Enumerator.emYesOrNo.Yes || request.ISHRCancel == Core.Data.Enumerator.emYesOrNo.Yes)
                                    {
                                        var _criAPN = new Criteria();
                                        var _conAPN = _criAPN.Conditions.New();
                                        _conAPN.FieldName = "DocEntry";
                                        _conAPN.Operation = emOperateSymbol.EQUAL;
                                        _conAPN.ConditionValue = request.ApproveNoteEntry;
                                        _conAPN.Relationship = Relationship.AND;
                                        _conAPN = _criAPN.Conditions.New();
                                        _conAPN.FieldName = "BusinessOrderNo";
                                        _conAPN.Operation = emOperateSymbol.EQUAL;
                                        _conAPN.ConditionValue = request.DocEntry;
                                        var _retAPN = parser.Search<ApprovalOrder>(_criAPN);
                                        if (_retAPN.ResultFlag)
                                        {
                                            var etyAPN = _retAPN.BusinessObjects.FirstOrDefault();
                                            if (!string.IsNullOrEmpty(etyAPN.DocEntry.ToString()))
                                            {
                                                etyAPN.UIStatus = MagicBoxEnumerator.emUIStatus.Modify;
                                                etyAPN.Canceled = Core.Data.Enumerator.emYesOrNo.Yes;
                                                parser.Save<ApprovalOrder>(etyAPN);
                                            }
                                        }
                                        throw new Exception("已作废无需审批,请刷新列表继续其他审批");
                                    }
                                    #endregion
                                    #region 存休增量处理
                                    if (request.Compensate == SmartOffice.Enumerator.emCompensate.Rest)
                                    {
                                        var cri = new Criteria();
                                        cri.LoadChildren = emLoadChildren.Load;
                                        var con = cri.Conditions.New();
                                        con.FieldName = "UserId";
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = request.CreatorId;
                                        con.Relationship = Relationship.AND;
                                        con = cri.Conditions.New();
                                        con.FieldName = "Canceled";
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = "N";
                                        con.Relationship = Relationship.AND;
                                        con = cri.Conditions.New();
                                        con.FieldName = "CompanyId";
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = request.CompanyId;
                                        var arhRet = parser.Search<AvailableRemainHoliday>(cri);
                                        if (!arhRet.ResultFlag)
                                        {
                                            throw new Exception("存量表查询时异常," + arhRet.ResultMessage.ToString());
                                        }
                                        if (arhRet.BusinessObjects.FirstOrDefault() == null)
                                        {
                                            //创建一条记录
                                            var arhEntityNew = new AvailableRemainHoliday();
                                            arhEntityNew.CreatorId = request.CreatorId;
                                            arhEntityNew.DocEntry = new AvailableRemainHolidayManager().GetMaxDocEntry();
                                            arhEntityNew.DocNum = arhEntityNew.DocEntry.ToString();
                                            arhEntityNew.CompanyId = request.CompanyId;
                                            arhEntityNew.UserId = request.CreatorId;
                                            arhEntityNew.RemainValue = string.IsNullOrEmpty(request.Hours.ToString()) ? 0 : Convert.ToDecimal(request.Hours);
                                            arhEntityNew.UIStatus = SmartOffice.Enumerator.emUIStatus.New;
                                            var Line = new AvailableRemainHolidayLine();
                                            Line.DocEntry = arhEntityNew.DocEntry;
                                            Line.ApprovedYesDate = DateTime.Now;
                                            Line.Canceled = Core.Data.Enumerator.emYesOrNo.No;
                                            Line.Closed = Core.Data.Enumerator.emYesOrNo.No;
                                            Line.LineNum = 1;
                                            Line.RequestDate = request.CreateDate;
                                            Line.UIStatus = SmartOffice.Enumerator.emUIStatus.New;
                                            arhEntityNew.AvailableRemainHolidayLines.Add(Line);
                                            var arhInsertRet = parser.Save<AvailableRemainHoliday>(arhEntityNew);
                                            if (!arhInsertRet.ResultFlag)
                                            {
                                                throw new Exception("存储存量表时异常,信息:" + arhInsertRet.ResultMessage.ToString());
                                            }
                                        }
                                        if (arhRet.BusinessObjects.FirstOrDefault() != null)
                                        {
                                            //更新一条记录
                                            var arhEntity = arhRet.BusinessObjects.FirstOrDefault();
                                            //验证是否超次数
                                            #region 验证是否超次数
                                            cri = new Criteria();
                                            con = cri.Conditions.New();
                                            con.FieldName = "CompanyId";
                                            con.Operation = emOperateSymbol.EQUAL;
                                            con.ConditionValue = request.CompanyId;
                                            con.Relationship = Relationship.AND;
                                            con = cri.Conditions.New();
                                            con.FieldName = "Activated";
                                            con.Operation = emOperateSymbol.EQUAL;
                                            con.ConditionValue = "Y";
                                            var initSeaRet = parser.Search<Initialize>(cri);
                                            if (!initSeaRet.ResultFlag)
                                            {
                                                throw new Exception("查询初始化表异常,信息:" + initSeaRet.ResultMessage.ToString());
                                            }
                                            var initEntity = initSeaRet.BusinessObjects.FirstOrDefault();
                                            var logCount = arhEntity.AvailableRemainHolidayLines.ToList().FindAll(c => Convert.ToDateTime(c.ApprovedYesDate).ToString("yyyy-MM") == Convert.ToDateTime(request.BeginDate).ToString("yyyy-MM")).Count;
                                            if (logCount >= initEntity.ChangeShiftsCountEveryMonth)
                                            {
                                                throw new Exception("已超过系统限制次数");
                                            }
                                            #endregion
                                            arhEntity.RemainValue = arhEntity.RemainValue + (string.IsNullOrEmpty(request.Hours.ToString()) ? 0 : Convert.ToDecimal(request.Hours));
                                            arhEntity.UpdatorId = request.UpdatorId;
                                            arhEntity.UIStatus = SmartOffice.Enumerator.emUIStatus.New;
                                            var Line = new AvailableRemainHolidayLine();
                                            Line.DocEntry = arhEntity.DocEntry;
                                            Line.ApprovedYesDate = DateTime.Now;
                                            Line.Canceled = Core.Data.Enumerator.emYesOrNo.No;
                                            Line.Closed = Core.Data.Enumerator.emYesOrNo.No;
                                            Line.LineNum = (arhEntity.AvailableRemainHolidayLines.Count() + 1);
                                            Line.RequestDate = request.CreateDate;
                                            Line.UIStatus = SmartOffice.Enumerator.emUIStatus.New;
                                            arhEntity.AvailableRemainHolidayLines.Add(Line);
                                            var arhUpdateRet = parser.Save<AvailableRemainHoliday>(arhEntity);
                                            if (!arhUpdateRet.ResultFlag)
                                            {
                                                throw new Exception("更新存量表时异常,信息:" + arhUpdateRet.ResultMessage.ToString());
                                            }
                                        }
                                    }
                                    #endregion
                                    #region 申请单处理
                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IExtraWork>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    #endregion
                                    break;
                                default:
                                    break;
                            }
                            break;
                        case "ReceiptInvoiceRequest"://收款开票申请
                            #region 收款开票
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as IReceiptInvoiceRequest);
                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IReceiptInvoiceRequest>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    var newObj = new ReceiptInvoice();
                                    newObj.CreatorId = request.CreatorId;
                                    newObj.CreateDate = request.CreateDate;
                                    newObj.Remarks = request.Remarks;
                                    newObj.CompanyId = request.CompanyId;
                                    newObj.ApproveComments = request.ApproveComments;
                                    newObj.ApprovalCount = request.ApprovalCount;
                                    newObj.BaseType = request.ObjectType;
                                    newObj.BaseEntry = request.DocEntry.ToString();
                                    newObj.DocDate = request.DocDate;
                                    newObj._IsApproving = request._IsApproving;
                                    newObj.InvoiceStatus = request.InvoiceStatus;
                                    newObj.isFirstMoney = request.isFirstMoney;
                                    newObj.BPCode = request.BPCode;
                                    newObj.Amount = request.Amount;
                                    newObj.BranchId = request.BranchId;
                                    newObj.InvoiceType = request.InvoiceType;
                                    newObj.InvoiceTitle = request.InvoiceTitle;
                                    newObj.TaxNo = request.TaxNo;
                                    newObj.AddressTel = request.AddressTel;
                                    newObj.Bank = request.Bank;
                                    newObj.CardNo = request.CardNo;
                                    newObj.ExpressNo = request.ExpressNo;
                                    newObj.ExpressAddress = request.ExpressAddress;
                                    newObj.ExpressContact = request.ExpressContact;
                                    newObj.ExpressTel = request.ExpressTel;
                                    newObj.InvoiceRemarks = request.InvoiceRemarks;

                                    foreach (var oldLine in request.ReceiptInvoiceRequestInvoiceItems)
                                    {
                                        var newLine = newObj.ReceiptInvoiceInvoiceItems.New();
                                        newLine.LineNum = oldLine.LineNum;
                                        newLine.Remarks = oldLine.Remarks;
                                        newLine.InvoiceItemName = oldLine.InvoiceItemName;
                                        newLine.Standard = oldLine.Standard;
                                        newLine.MeasuringUnit = oldLine.MeasuringUnit;
                                        newLine.Num = oldLine.Num;
                                        newLine.Amount = oldLine.Amount;
                                    }
                                    var result = parser.Save<IReceiptInvoice>(newObj);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var request1 = (bo as IReceiptInvoiceRequest);
                                    request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IReceiptInvoiceRequest>(request1);
                                    if (result1.ResultFlag == false) throw new Exception(result1.ResultMessage);
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "SalaryStatus":
                            #region 薪资审批
                            /*绑定算法*/
                            #region 2021年9月27日 刘睿 原来业务流程考虑不全，改成一次审批提交多个SalaryStatus 通过ApproveNoteEntry回写
                            //if (true)
                            //{
                            //    var requestEntity = (bo as SalaryStatus);
                            //    var criSS = new Criteria();
                            //    var conSS = criSS.Conditions.New();
                            //    conSS.FieldName = "Year";
                            //    conSS.Operation = emOperateSymbol.EQUAL;
                            //    conSS.ConditionValue = requestEntity.Year;
                            //    conSS.Relationship = Relationship.AND;
                            //    conSS = criSS.Conditions.New();
                            //    conSS.FieldName = "Month";
                            //    conSS.Operation = emOperateSymbol.EQUAL;
                            //    conSS.ConditionValue = requestEntity.Month;
                            //    conSS.Relationship = Relationship.AND;
                            //    conSS = criSS.Conditions.New();
                            //    conSS.FieldName = "CompanyId";
                            //    conSS.Operation = emOperateSymbol.EQUAL;
                            //    conSS.ConditionValue = requestEntity.CompanyId;
                            //    conSS.Relationship = Relationship.AND;
                            //    conSS = criSS.Conditions.New();
                            //    conSS.FieldName = "InvCompanyId";
                            //    conSS.Operation = emOperateSymbol.EQUAL;
                            //    conSS.ConditionValue = requestEntity.InvCompanyId;
                            //    var retSS = parser.Search<SalaryStatus>(criSS);
                            //    if (!retSS.ResultFlag)
                            //    {
                            //        throw new Exception("查询数据异常:" + retSS.ResultMessage.ToString());
                            //    }
                            //    foreach (var item in retSS.BusinessObjects.ToList())
                            //    {
                            //        if (item.DocEntry != requestEntity.DocEntry)
                            //        {
                            //            item.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                            //            item.Approve = requestEntity.Approve;
                            //            item.ApproveComments = requestEntity.ApproveComments;
                            //            item.ApproveStatus = requestEntity.ApproveStatus;
                            //            item.ApproveNoteEntry = requestEntity.ApproveNoteEntry;
                            //            item.Canceled = requestEntity.Canceled;
                            //            item.Closed = (bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved ? Core.Data.Enumerator.emYesOrNo.Yes : Core.Data.Enumerator.emYesOrNo.No;
                            //            item.DocStatus = (bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved ? Core.Data.Enumerator.emDocStatus.Close : Core.Data.Enumerator.emDocStatus.Open;
                            //            parser.Save<SalaryStatus>(item);
                            //        }
                            //        else
                            //        {
                            //            requestEntity.Closed = (bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved ? Core.Data.Enumerator.emYesOrNo.Yes : Core.Data.Enumerator.emYesOrNo.No;
                            //            requestEntity.DocStatus = (bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved ? Core.Data.Enumerator.emDocStatus.Close : Core.Data.Enumerator.emDocStatus.Open;
                            //            requestEntity.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                            //            parser.Save<SalaryStatus>(requestEntity);
                            //        }
                            //    }
                            //}
                            /*非绑定算法*/
                            if (false)
                            {
                                //上游已经处理,此处不做处理
                            }

                            #endregion
                            var requestEntity = (bo as SalaryStatus);
                            var criSS = new Criteria();
                            var conSS = criSS.Conditions.New();
                            conSS.FieldName = "ApproveNoteEntry";
                            conSS.Operation = emOperateSymbol.EQUAL;
                            conSS.ConditionValue = requestEntity.ApproveNoteEntry;
                            conSS.Relationship = Relationship.AND;
                            conSS = criSS.Conditions.New();
                            conSS.FieldName = "CompanyId";
                            conSS.Operation = emOperateSymbol.EQUAL;
                            conSS.ConditionValue = requestEntity.CompanyId;
                            conSS.Relationship = Relationship.AND;
                            conSS = criSS.Conditions.New();
                            conSS.FieldName = "ApproveStatus";
                            conSS.Operation = emOperateSymbol.EQUAL;
                            conSS.ConditionValue = 'P';
                            conSS.Relationship = Relationship.AND;
                            var retSS = parser.Search<SalaryStatus>(criSS);
                            if (!retSS.ResultFlag)
                            {
                                throw new Exception(retSS.ResultMessage);
                            }
                            if (retSS.BusinessObjects.Count == 0)
                            {
                                throw new Exception("找不到审批单据");
                            }

                            foreach (var item in retSS.BusinessObjects)
                            {
                                if (item.DocEntry != requestEntity.DocEntry)
                                {
                                    item.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                                    item.Approve = requestEntity.Approve;
                                    item.ApproveComments = requestEntity.ApproveComments;
                                    item.ApproveStatus = requestEntity.ApproveStatus;
                                    item.ApproveNoteEntry = requestEntity.ApproveNoteEntry;
                                    item.Canceled = requestEntity.Canceled;
                                    item.Closed = (bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved ? Core.Data.Enumerator.emYesOrNo.Yes : Core.Data.Enumerator.emYesOrNo.No;
                                    item.DocStatus = (bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved ? Core.Data.Enumerator.emDocStatus.Close : Core.Data.Enumerator.emDocStatus.Open;
                                    parser.Save<SalaryStatus>(item);
                                }
                                else
                                {
                                    requestEntity.Closed = (bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved ? Core.Data.Enumerator.emYesOrNo.Yes : Core.Data.Enumerator.emYesOrNo.No;
                                    requestEntity.DocStatus = (bo as IApprove).ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved ? Core.Data.Enumerator.emDocStatus.Close : Core.Data.Enumerator.emDocStatus.Open;
                                    requestEntity.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                                    parser.Save<SalaryStatus>(requestEntity);
                                }
                            }
                            #endregion
                            break;
                        case "RecruitRequest":
                            #region 转正申请
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as IRecruitRequest);
                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IRecruitRequest>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "LeaveJobRequest":
                            #region 离职申请
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var request = (bo as ILeaveJobRequest);
                                    request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<ILeaveJobRequest>(request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "HolidayDelay":
                            #region 年假延期申请
                            if (true)
                            {
                                var cri = new Criteria();
                                var con = cri.Conditions.New();
                                switch ((bo as IHolidayDelay).ApproveStatus)
                                {
                                    case Core.Data.Enumerator.emApproveStatus.Approved:
                                        try
                                        {
                                            var request = (bo as HolidayDelay);
                                            parser = new BusinessObjectParser();
                                            cri = new Criteria();
                                            con = cri.Conditions.New();
                                            con.FieldName = "Activated";
                                            con.Operation = emOperateSymbol.EQUAL;
                                            con.ConditionValue = "Y";
                                            con.Relationship = Relationship.AND;
                                            con = cri.Conditions.New();
                                            con.FieldName = "UserId";
                                            con.Operation = emOperateSymbol.EQUAL;
                                            con.ConditionValue = request.CreatorId;
                                            con.Relationship = Relationship.AND;
                                            con = cri.Conditions.New();
                                            con.FieldName = "Year";
                                            con.Operation = emOperateSymbol.EQUAL;
                                            con.ConditionValue = DateTime.Now.AddYears(1).Year.ToString();
                                            con.Relationship = Relationship.AND;
                                            con = cri.Conditions.New();
                                            con.FieldName = "HolidayType";
                                            con.Operation = emOperateSymbol.EQUAL;
                                            con.ConditionValue = "01";
                                            var ret = parser.Search<RemainSalaryHolidayLog>(cri);
                                            if (!ret.ResultFlag)
                                            {
                                                throw new Exception("查询假期剩余量异常," + ret.ResultMessage.ToString());
                                            }
                                            if (ret.BusinessObjects.Count == 0)
                                            {
                                                throw new Exception("不允许审批通过,原因：查询不到假期剩余量数据，请先维护【" + request.Creator + "】该类型假期剩余量");
                                            }
                                            var entity = ret.BusinessObjects.FirstOrDefault();
                                            entity.RemainNum = entity.RemainNum + request.Days;
                                            entity.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                                            var ret1 = parser.Save<RemainSalaryHolidayLog>(entity);
                                            if (!ret.ResultFlag)
                                            {
                                                throw new Exception("保存假期剩余量异常," + ret1.ResultMessage.ToString());
                                            }
                                        }
                                        catch (Exception ex)
                                        {
                                            throw new Exception(ex.Message.ToString());
                                        }
                                        break;
                                    case Core.Data.Enumerator.emApproveStatus.Rejected:
                                        var Model_HD = (bo as HolidayDelay);
                                        Model_HD.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                        var res_Save_HD = parser.Save<HolidayDelay>(Model_HD);
                                        if (res_Save_HD.ResultFlag == false) throw new Exception(res_Save_HD.ResultMessage);
                                        #region 累加假期剩余量,先查询，更新数据再保存
                                        cri = new Criteria();
                                        con = cri.Conditions.New();
                                        con.FieldName = "UserId";
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = Model_HD.CreatorId;
                                        con.Relationship = Relationship.AND;
                                        con = cri.Conditions.New();
                                        con.FieldName = "Year";
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = DateTime.Now.Year.ToString();
                                        con.Relationship = Relationship.AND;
                                        con = cri.Conditions.New();
                                        con.FieldName = "HolidayType";
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = "01";
                                        con.Relationship = Relationship.AND;
                                        con = cri.Conditions.New();
                                        con.FieldName = "CompanyId";
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = Model_HD.CompanyId;
                                        var retRSHT = parser.Search<RemainSalaryHolidayLog>(cri);
                                        if (!retRSHT.ResultFlag)
                                        {
                                            throw new Exception("查询剩余假期数量异常," + retRSHT.ResultMessage.ToString());
                                        }
                                        if (retRSHT.BusinessObjects == null || retRSHT.BusinessObjects[0] == null || retRSHT.BusinessObjects.Count <= 0)
                                        {
                                            throw new Exception("查询不到[" + Model_HD.Creator + "]年假的剩余假期");
                                        }
                                        var __RSHTEntity = retRSHT.BusinessObjects[0];

                                        __RSHTEntity.RemainNum = __RSHTEntity.RemainNum + Model_HD.Days;
                                        __RSHTEntity.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                                        var retInfoRSHT = parser.Save<RemainSalaryHolidayLog>(__RSHTEntity);
                                        if (!retInfoRSHT.ResultFlag)
                                        {
                                            throw new Exception("回滚假期剩余量失败," + retInfoRSHT.ResultMessage.ToString());
                                        }
                                        #endregion
                                        break;
                                    default:
                                        break;
                                }
                            }
                            #endregion
                            break;
                        default:
                            break;
                    }
                }
                else
                {
                    throw new Exception("此业务不是系统内部对象");
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 系统外单据单据使用
        /// </summary>
        /// <param name="approveStatus"></param>
        /// <param name="entity"></param>
        private static void Manager_ApproveNoticeExternalEvent(Core.Data.Enumerator.emApproveStatus approveStatus, IApprovalNote entity,Boolean last)
        {
            try
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "Code";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.Template;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Activated";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
                var parser = new BusinessObjectParser();
                var result = parser.Search<IApprovalTemplate>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                var at = result.BusinessObjects.FirstOrDefault();
                if (at == null) throw new Exception($"【{entity.Template}】审核模板不存在，请联系管理员");
                if (at.DocType == MagicBoxEnumerator.emDocType.External)
                {
                    var assemblyFile = urlConvertorlocal(at.ExternalDll);
                    if (File.Exists(assemblyFile) == false) throw new Exception($"【{at.ExternalDll}】程序集文件不存在，请联系管理员");
                    var assembly = System.Reflection.Assembly.LoadFrom(assemblyFile);
                    foreach (var type in assembly.GetTypes())
                    {
                        if (type.BaseType != typeof(SmartOffice.ExternalApproveServices.ApproveService)) continue;

                        var instance = assembly.CreateInstance(type.FullName) as SmartOffice.ExternalApproveServices.IApproveService;
                        if (string.IsNullOrEmpty(entity.AttachmentName))
                        {
                            instance.Run(entity.BusinessType, entity.BusinessOrderNo, entity.ApproveStatus.ToString(), last, entity.ApprovalComments, entity.Approver.ToString(), entity.ApprovalComments);
                        }
                        else
                        {
                            Logger.Writer("文件路径：" + entity.AttachmentPath);
                            var fileName = AppDomain.CurrentDomain.BaseDirectory + entity.AttachmentPath.Replace("/", "\\");
                            using (var fs = new FileStream(fileName, FileMode.Open, System.IO.FileAccess.Read, FileShare.ReadWrite))
                            {
                                //var length = Convert.ToInt32(fs.Length);
                                //var btyes = new byte[length];
                                //string path = ((System.IO.FileStream)fs).Name;

                                //fs.Read(btyes, 0,length);
                                //var ms = new MemoryStream();
                                //ms.Write(btyes, 0, length);
                                instance.Run(entity.BusinessType, entity.BusinessOrderNo, entity.ApproveStatus.ToString(), last, fileName, entity.Approver.ToString(), entity.ApprovalComments);
                                //if (entity.BusinessType == "FRP-Contract") {
                                //    instance.Run(entity.BusinessType, entity.BusinessOrderNo, entity.ApproveStatus.ToString(), fileName, entity.Approver.ToString(), entity.ApprovalComments);
                                //}
                                //else {
                                //    instance.Run(entity.BusinessType, entity.BusinessOrderNo, entity.ApproveStatus.ToString(), entity.ApprovalComments, fileName);
                                //}

                            }
                        }
                        break;
                    }
                }

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 相对路径转换成服务器本地物理路径
        /// </summary>
        /// <param name="filepath"></param>
        /// <returns></returns>
        private static string urlConvertorlocal(string filepath)
        {
            string rootDir = System.Web.HttpContext.Current.Server.MapPath(System.Web.HttpContext.Current.Request.ApplicationPath.ToString());//获取程序根目录
            string localFilePath = rootDir + filepath.Replace(@"/", @"\"); //转换成绝对路径
            return localFilePath;
        }


    }
}
