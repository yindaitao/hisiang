using MagicBox.Core;
using MagicBox.Models;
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
            manager.ApproveNoticeInteralEvent += Manager_ApproveNoticeInteralEvent;

            manager.ApproveNoticeExternalEvent += Manager_ApproveNoticeExternalEvent;
        }

        /// <summary>
        /// 此方法中，不需要考虑事务的问题，因为事项已在上游事件中处理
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

                                    foreach (var oldLine in request.ReimbursementRequestLines)
                                    {
                                        var newLine = newObj.ReimbursementLines.New();
                                        newLine.LineNum = oldLine.LineNum;
                                        newLine.Remarks = oldLine.Remarks;
                                        newLine.Amount = oldLine.Amount;
                                        newLine.DocDate = oldLine.DocDate;
                                        newLine.ReimbursementTypeCode = oldLine.ReimbursementTypeCode;
                                        newLine.Count = oldLine.Count;
                                        newLine.VatCode = oldLine.VatCode;
                                        newLine.VatRate = oldLine.VatRate;
                                        newLine.Currency = oldLine.Currency;
                                        newLine.ImgName = oldLine.ImgName;
                                        newLine.Imgs = oldLine.Imgs;
                                    }
                                    foreach (var item in request.ReimbursementRequestRepaymentLines)//冲销明细
                                    {
                                        var newItem = newObj.ReimbursementRepaymentLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.BaseType = item.BaseType;
                                        newItem.BaseEntry = item.BaseEntry;
                                    }
                                    foreach (var item in request.ReimbursementRequestDividingLines)//分摊明细
                                    {
                                        var newItem = newObj.ReimbursementDividingLines.New();
                                        newItem.LineNum = item.LineNum;
                                        newItem.Remarks = item.Remarks;
                                        newItem.Amount = item.Amount;
                                        newItem.Count = item.Count;
                                        newItem.InvCompanyCode = item.InvCompanyCode;
                                        newItem.InvOrganizationCode = item.InvOrganizationCode;
                                        newItem.UserId = item.UserId;
                                        newItem.DocDate = item.DocDate;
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
                                    newObj.PayType = request.PayType;
                                    newObj.IsRepaymentBorrow = request.IsRepaymentBorrow;
                                    newObj.ReimbursementAmount = request.ReimbursementAmount;
                                    newObj.WriteOffAmount = request.WriteOffAmount;
                                    newObj.Amount = request.Amount;
                                    newObj.BPCode = request.BPCode;
                                    newObj.Bank = request.Bank;
                                    newObj.AccountCode = request.AccountCode;
                                    newObj.AccountName = request.AccountName;
                                    newObj.Currency = request.Currency;
                                    newObj.InvCompanyId = request.InvCompanyId;
                                    newObj.InvOrganizationCode = request.InvOrganizationCode;

                                    newObj.Reasons = request.Reasons;
                                    newObj.Days = request.Days;
                                    newObj.AllowanceAmount = request.AllowanceAmount;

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
                                        newLine.DocDate = oldLine.DocDate;
                                        newLine.ReimbursementTypeCode = oldLine.ReimbursementTypeCode;
                                        newLine.VatCode = oldLine.VatCode;
                                        newLine.VatRate = oldLine.VatRate;
                                        newLine.Currency = oldLine.Currency;
                                        newLine.ImgName = oldLine.ImgName;
                                        newLine.Imgs = oldLine.Imgs;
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
                                        newItem.InvCompanyCode = item.InvCompanyCode;
                                        newItem.InvOrganizationCode = item.InvOrganizationCode;
                                        newItem.UserId = item.UserId;
                                        newItem.DocDate = item.DocDate;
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
                                    borrow.PettyCashCode = borrowrequest.PettyCashCode;
                                    borrow.PettyCashName = borrowrequest.PettyCashName;
                                    //borrow.OpenAmount = borrowrequest.OpenAmount;
                                    //borrow.CloseAmount = borrowrequest.CloseAmount;
                                    borrow._IsApproving = borrowrequest._IsApproving;
                                    borrow.ApprovalCount = borrowrequest.ApprovalCount;
                                    //borrow.OriginalDocEntry = borrowrequest.OriginalDocEntry;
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
                        case "AdvancePayRequest"://预支
                            #region 还款
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    //保存还款单
                                    IAdvancePayRequest AdvancePayrequest = (bo as IAdvancePayRequest);
                                    AdvancePayrequest.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    AdvancePayrequest.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IAdvancePayRequest>(AdvancePayrequest);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    AdvancePay AdvancePay = new AdvancePay();
                                    AdvancePay.DocNum = AdvancePayrequest.DocNum;
                                    AdvancePay.Amount = AdvancePayrequest.Amount;
                                    AdvancePay.BaseType = AdvancePayrequest.ObjectType;
                                    AdvancePay.CreateDate = AdvancePayrequest.CreateDate;
                                    AdvancePay.Creator = AdvancePayrequest.Creator;
                                    AdvancePay.CreatorId = AdvancePayrequest.CreatorId;
                                    AdvancePay.DocDate = AdvancePayrequest.DocDate;
                                    AdvancePay.PayType = AdvancePayrequest.PayType;
                                    AdvancePay.AdvancePayType = AdvancePayrequest.AdvancePayType;
                                    AdvancePay.AdvancePayTypeName = AdvancePayrequest.AdvancePayTypeName;

                                    AdvancePay.AccountNumber = AdvancePayrequest.AccountNumber;
                                    AdvancePay.AcceptingUnit = AdvancePayrequest.AcceptingUnit;
                                    AdvancePay.FinalState = AdvancePayrequest.FinalState;
                                    AdvancePay.ImgName = AdvancePayrequest.ImgName;
                                    AdvancePay.Imgs = AdvancePayrequest.Imgs;
                                    AdvancePay.AdvancePayDate = AdvancePayrequest.AdvancePayDate;
                                    AdvancePay.CostTypeCode = AdvancePayrequest.CostTypeCode;
                                    AdvancePay.CostTypeName = AdvancePayrequest.CostTypeName;
                                    AdvancePay.PayToCompanyId = AdvancePayrequest.PayToCompanyId;
                                    AdvancePay.PayToCompanyName = AdvancePayrequest.PayToCompanyName;
                                    AdvancePay.ItemStatus = AdvancePayrequest.ItemStatus;
                                    AdvancePay.OpenAmount = AdvancePayrequest.OpenAmount;
                                    AdvancePay.CloseAmount = AdvancePayrequest.CloseAmount;
                                    AdvancePay.OpenCount = AdvancePayrequest.OpenCount;
                                    AdvancePay.CloseCount = AdvancePayrequest.CloseCount;
                                    AdvancePay.isPay = AdvancePayrequest.isPay;
                                    AdvancePay.Instructions = AdvancePayrequest.Instructions;
                                    AdvancePay.AdvanceUseLimitType = AdvancePayrequest.AdvanceUseLimitType;
                                    AdvancePay.AdvanceUseLimit = AdvancePayrequest.AdvanceUseLimit;
                                    AdvancePay.AdvanceUseLimitName = AdvancePayrequest.AdvanceUseLimitName;
                                    AdvancePay.VatCode = AdvancePayrequest.VatCode;
                                    AdvancePay.VatName = AdvancePayrequest.VatName;
                                    AdvancePay.VatRate = AdvancePayrequest.VatRate;

                                    AdvancePay.OrganizationCode = AdvancePayrequest.OrganizationCode;
                                    AdvancePay.OrganizationName = AdvancePayrequest.OrganizationName;
                                    AdvancePay.InvOrganizationCode = AdvancePayrequest.InvOrganizationCode;
                                    AdvancePay.InvOrganizationName = AdvancePayrequest.InvOrganizationName;
                                    AdvancePay.InvCompanyId = AdvancePayrequest.InvCompanyId;
                                    AdvancePay.InvCompanyName = AdvancePayrequest.InvCompanyName;
                                    AdvancePay.CompanyId = AdvancePayrequest.CompanyId;
                                    AdvancePay.OrganizationCode = AdvancePayrequest.OrganizationCode;
                                    AdvancePay.OrganizationName = AdvancePayrequest.OrganizationName;
                                    AdvancePay.Remarks = AdvancePayrequest.Remarks;
                                    AdvancePay.BaseEntry = AdvancePayrequest.DocEntry;
                                    AdvancePay._IsApproving = AdvancePayrequest._IsApproving;
                                    AdvancePay.ApprovalCount = AdvancePayrequest.ApprovalCount;
                                    AdvancePay.OriginalDocEntry = AdvancePayrequest.OriginalDocEntry;
                                    foreach (var item in AdvancePayrequest.AdvancePayRequestLines)//还款明细
                                    {
                                        var newItem = AdvancePay.AdvancePayLines.New();
                                        newItem.DocEntry = item.DocEntry;
                                        newItem.LineNum = item.LineNum;
                                        newItem.Version = item.Version;
                                        newItem.Remarks = item.Remarks;
                                        newItem.LineStatus = item.LineStatus;
                                        newItem.Closed = item.Closed;
                                        newItem.Canceled = item.Canceled;
                                        newItem.Amount = item.Amount;
                                        newItem.DetailType = item.DetailType;
                                        newItem.Currency = item.Currency;
                                        newItem.UnitPrice = item.UnitPrice;
                                        newItem.Amount = item.Amount;
                                        newItem.TotalAmount = item.TotalAmount;
                                        newItem.OpenTotalAmount = item.OpenTotalAmount;

                                        newItem.Count = item.Count;
                                        newItem.TotalCount = item.TotalCount;
                                        newItem.OpenTotalCount = item.OpenTotalCount;
                                        newItem.ItemName = item.ItemName;
                                    }

                                    foreach (var item in AdvancePayrequest.AdvancePayRequestOriginators)//还款明细
                                    {
                                        var newItem = AdvancePay.AdvancePayOriginators.New();
                                        newItem.DocEntry = item.DocEntry;
                                        newItem.LineNum = item.LineNum;
                                        newItem.Version = item.Version;
                                        newItem.Remarks = item.Remarks;
                                        newItem.LineStatus = item.LineStatus;
                                        newItem.Closed = item.Closed;
                                        newItem.Canceled = item.Canceled;
                                        newItem.Amount = item.Amount;
                                        newItem.CompanyCode = item.CompanyCode;
                                        newItem.CompanyName = item.CompanyName;
                                        newItem.OrganizationCode = item.OrganizationCode;
                                        newItem.Amount = item.Amount;
                                        newItem.OrganizationName = item.OrganizationName;
                                        newItem.UserId = item.UserId;

                                        newItem.UserName = item.UserName;
                                        newItem.Amount = item.Amount;
                                        newItem.OpenCount = item.OpenCount;
                                    }

                                    var result = parser.Save<AdvancePay>(AdvancePay);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var request1 = (bo as IAdvancePayRequest);
                                    request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IAdvancePayRequest>(request1);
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
                        default:
                            break;
                    }
                }
                else
                {
                    //系统外单据

                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="approveStatus"></param>
        /// <param name="entity"></param>
        private static void Manager_ApproveNoticeExternalEvent(Core.Data.Enumerator.emApproveStatus approveStatus, IApprovalNote entity)
        {
            switch (entity.BusinessType)
            {
                case "FRP-Payment":

                    var frpUrl = System.Configuration.ConfigurationManager.AppSettings["frpUrl"];
                    var frpUser = System.Configuration.ConfigurationManager.AppSettings["frpUser"];
                    var frpPwd = System.Configuration.ConfigurationManager.AppSettings["frpPwd"];

                    if (MagicBox.Common.WebApi.WebApiMethod.Login(frpUrl + "/Token", frpUser, frpPwd))
                    {
                        var obj = new
                        {
                            DocSerialNo = entity.BusinessOrderNo,
                            ApproveStatus = entity.ApproveStatus.ToString()
                        };
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(frpUrl + "/api/PaymentRequest/Approve", json, "application/json", true);
                        try
                        {
                            var result = Newtonsoft.Json.JsonConvert.DeserializeObject<resultClass>(resultJson);
                            if (result.RecordCount <= 0)
                            {
                                throw new Exception(result.data.ToString());
                            }
                        }
                        catch
                        {
                            throw new Exception(resultJson);
                        }
                    }

                    break;
            }
        }

        internal class resultClass
        {

            public int RecordCount { get; set; }
            public object data { get; set; }
        }

        /// <summary>
        /// 获取模板
        /// </summary>
        /// <param name="BusinessType"></param>
        /// <returns></returns>
        public static Tuple<string, string> messageTemplate(string BusinessType)
        {
            string requestType = string.Empty;
            string templatejson = string.Empty;
            switch (BusinessType)
            {
                case "ReimbursementRequest":
                    requestType = "普通报销";
                    templatejson = "ReimbursementRequest.json";
                    break;
                case "BorrowRequest":
                    requestType = "借款申请";
                    templatejson = "BorrowRequest.json";
                    break;
                case "ExpendRequest":
                    requestType = "分摊报销";
                    templatejson = "ExpendRequest.json";
                    break;
                case "BusinessTravelRequest":
                    requestType = "差旅费报销";
                    templatejson = "BusinessTravelRequest.json";
                    break;
                case "RepaymentRequest":
                    requestType = "还款申请";
                    templatejson = "RepaymentRequest.json";
                    break;
                case "AdvancePayRequest":
                    requestType = "预支报销申请";
                    templatejson = "AdvancePayRequest.json";
                    break;
            }
            return Tuple.Create(requestType, templatejson);
        }

    }
}
