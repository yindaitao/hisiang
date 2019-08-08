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
                        case "LeaveRequest"://请假
                            #region 请假 
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    //保存请假单
                                    ILeaveRequest leaverequest = (bo as ILeaveRequest);
                                    Leave leave = new Leave();

                                    leave.BeginDate = leaverequest.BeginDate;
                                    leave.EndDate = leaverequest.EndDate;
                                    leave.LeaveHours = leaverequest.LeaveHours;
                                    leave.LeaveType = leaverequest.LeaveType;
                                    leave.OrganizationCode = leaverequest.OrganizationCode;
                                    leave.OrganizationName = leaverequest.OrganizationName;
                                    leave.Remarks = leaverequest.Remarks;
                                    var result = parser.Save<Leave>(leave);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "ReimbursementRequest"://报销
                            #region 报销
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
                                    newObj.DocNum = request.DocNum;
                                    newObj.CreatorId = request.CreatorId;
                                    newObj.CreateDate = request.CreateDate;
                                    newObj.Remarks = request.Remarks;
                                    newObj.OrganizationCode = request.OrganizationCode;
                                    newObj.Amount = request.Amount;
                                    newObj.BorrowAmount = request.BorrowAmount;
                                    newObj.ReceiveAmount = request.ReceiveAmount;
                                    newObj.ReturnAmount = request.ReturnAmount;

                                    newObj.Imgs = request.Imgs;
                                    newObj.DocDate = request.DocDate;
                                    newObj.ReimbursementTypeCode = request.ReimbursementTypeCode;
                                    newObj.BaseType = request.ObjectType;
                                    newObj.BaseEntry = request.DocEntry;
                                    newObj.InvCompanyId = request.InvCompanyId;
                                    newObj.PayToCompanyId = request.PayToCompanyId;
                                    newObj.CompanyId = request.CompanyId;
                                    newObj.InvOrganizationCode = request.InvOrganizationCode;
                                    newObj.InvDepartment = request.InvDepartment;
                                    newObj.CostTypeCode = request.CostTypeCode;
                                    newObj.ItemType = request.ItemType;
                                    newObj.PayType = request.PayType;
                                    newObj.AccountNumber = request.AccountNumber;
                                    newObj.AcceptingUnit = request.AcceptingUnit;
                                    newObj.VehicleManagementCode = request.VehicleManagementCode;
                                    newObj.IsRepaymentBorrow = request.IsRepaymentBorrow;
                                    newObj.RepaymentAmount = request.RepaymentAmount;
                                    newObj.FenTanType = request.FenTanType;
                                    newObj._IsApproving = request._IsApproving;
                                    newObj.ApprovalCount = request.ApprovalCount;
                                    newObj.OriginalDocEntry = request.OriginalDocEntry;
                                    foreach (var oldLine in request.ReimbursementRequestLines)
                                    {
                                        var newLine = newObj.ReimbursementLines.New();
                                        newLine.LineNum = oldLine.LineNum;
                                        newLine.Remarks = oldLine.Remarks;
                                        newLine.Amount = oldLine.Amount;
                                        newLine.Imgs = oldLine.Imgs;
                                        newLine.DocDate = oldLine.DocDate;
                                        newLine.ReimbursementTypeCode = oldLine.ReimbursementTypeCode;
                                        newLine.Count = oldLine.Count;
                                        newLine.LineStatus = oldLine.LineStatus;
                                        newLine.VatCode = oldLine.VatCode;
                                        newLine.VatRate = oldLine.VatRate;
                                        newLine.Currency = oldLine.Currency;
                                        newLine.ImgName = oldLine.ImgName;



                                    }
                                    foreach (var item in request.ReimbursementRequestRepaymentLines)//冲销明细
                                    {
                                        var newItem = newObj.ReimbursementRepaymentLines.New();
                                        newItem.DocEntry = item.DocEntry; newItem.LineNum = item.LineNum;
                                        //;newItem.ObjType=item.ObjectType
                                        //;newItem.VisOrder=item.VisibleOrder
                                        newItem.Version = item.Version;
                                        newItem.Remarks = item.Remarks;
                                        newItem.LineStatus = item.LineStatus;
                                        newItem.Closed = item.Closed;
                                        newItem.Canceled = item.Canceled;
                                        newItem.Amount = item.Amount;
                                        newItem.TotalAmount = item.TotalAmount;
                                        newItem.RepaymentAmount = item.RepaymentAmount;
                                        newItem.LastAmount = item.LastAmount;
                                        newItem.BorrowDate = item.BorrowDate;
                                        newItem.BorrowRequestDocEntry = item.BorrowRequestDocEntry;
                                        newItem.BorrowReason = item.BorrowReason;
                                    }
                                    foreach (var item in request.ReimbursementRequestDividingLines)//分摊明细
                                    {
                                        var newItem = newObj.ReimbursementDividingLines.New();
                                        newItem.DocEntry = item.DocEntry;
                                        newItem.LineNum = item.LineNum;
                                        //newItem.ObjType = item.ObjectType;
                                        //newItem.VisOrder = item.VisibleOrder;
                                        newItem.Version = item.Version;
                                        newItem.Remarks = item.Remarks;
                                        newItem.LineStatus = item.LineStatus;
                                        newItem.Closed = item.Closed;
                                        newItem.Canceled = item.Canceled;
                                        newItem.Amount = item.Amount;
                                        newItem.Count = item.Count;
                                        newItem.CompanyCode = item.CompanyCode;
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
                        case "BusinesstravelRequest"://差旅
                            #region 报销
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    var btr_request = (bo as IBusinesstravelRequest);
                                    btr_request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    btr_request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IBusinesstravelRequest>(btr_request);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    var _newObj = new Businesstravel();
                                    _newObj.DocNum = btr_request.DocNum;
                                    _newObj.CreatorId = btr_request.CreatorId;
                                    _newObj.CreateDate = btr_request.CreateDate;
                                    _newObj.Remarks = btr_request.Remarks;
                                    _newObj.OrganizationCode = btr_request.OrganizationCode;
                                    _newObj.Amount = btr_request.Amount;
                                    _newObj.BorrowAmount = btr_request.BorrowAmount;
                                    _newObj.ReceiveAmount = btr_request.ReceiveAmount;
                                    _newObj.ReturnAmount = btr_request.ReturnAmount;
                                    _newObj.Imgs = btr_request.Imgs;
                                    _newObj.DocDate = btr_request.DocDate;
                                    _newObj.ReimbursementTypeCode = btr_request.ReimbursementTypeCode;
                                    _newObj.BaseType = btr_request.ObjectType;
                                    _newObj.BaseEntry = btr_request.DocEntry;
                                    _newObj.InvCompanyId = btr_request.InvCompanyId;
                                    _newObj.PayToCompanyId = btr_request.PayToCompanyId;
                                    _newObj.CompanyId = btr_request.CompanyId;
                                    _newObj.InvOrganizationCode = btr_request.InvOrganizationCode;
                                    _newObj.InvDepartment = btr_request.InvDepartment;
                                    _newObj.CostTypeCode = btr_request.CostTypeCode;
                                    _newObj.ItemType = btr_request.ItemType;
                                    _newObj.Days = btr_request.Days;
                                    _newObj.ReimbursementTypeCode = btr_request.ReimbursementTypeCode;
                                    _newObj.ApproveStatus = btr_request.ApproveStatus;
                                    _newObj.ApproveComments = btr_request.ApproveComments;
                                    _newObj.PayType = btr_request.PayType;
                                    _newObj.AccountNumber = btr_request.AccountNumber;
                                    _newObj.AcceptingUnit = btr_request.AcceptingUnit;
                                    _newObj.OrganizationCode = btr_request.OrganizationCode;
                                    _newObj.BorrowAmount = btr_request.BorrowAmount;
                                    _newObj.ReceiveAmount = btr_request.ReceiveAmount;
                                    _newObj.ReturnAmount = btr_request.ReturnAmount;
                                    _newObj.CompanyId = btr_request.CompanyId;
                                    _newObj.InvCompanyId = btr_request.InvCompanyId;
                                    _newObj.InvOrganizationCode = btr_request.InvOrganizationCode;
                                    _newObj.ItemType = btr_request.ItemType;
                                    _newObj.InvDepartment = btr_request.InvDepartment;
                                    _newObj.Reasons = btr_request.Reasons;
                                    _newObj._IsApproving = btr_request._IsApproving;
                                    _newObj.IsRepaymentBorrow = btr_request.IsRepaymentBorrow;
                                    _newObj.RepaymentAmount = btr_request.RepaymentAmount;
                                    _newObj.FenTanType = btr_request.FenTanType;
                                    _newObj.ApprovalCount = btr_request.ApprovalCount;
                                    _newObj.OriginalDocEntry = btr_request.OriginalDocEntry;
                                    _newObj.AllowanceAmount = btr_request.AllowanceAmount;
                                    foreach (var oldLine in btr_request.BusinesstravelRequestLines)//报销明细
                                    {
                                        var newLine = _newObj.BusinesstravelLines.New();
                                        newLine.LineNum = oldLine.LineNum;
                                        newLine.Remarks = oldLine.Remarks;
                                        newLine.Amount = oldLine.Amount;
                                        newLine.Imgs = oldLine.Imgs;
                                        newLine.DocDate = oldLine.DocDate;
                                        newLine.ReimbursementTypeCode = oldLine.ReimbursementTypeCode;
                                        newLine.Count = oldLine.Count;

                                        newLine.DetailType = oldLine.DetailType;
                                        newLine.DocDateStart = oldLine.DocDateStart;
                                        newLine.DocDateArrive = oldLine.DocDateArrive;
                                        newLine.StartPlace = oldLine.StartPlace;
                                        newLine.ArrivePlace = oldLine.ArrivePlace;
                                        newLine.TrafficType = oldLine.TrafficType;
                                        newLine.VatCode = oldLine.VatCode;
                                        newLine.VatRate = oldLine.VatRate;
                                        newLine.Currency = oldLine.Currency;
                                        newLine.ImgName = oldLine.ImgName;
                                        newLine.AllowanceAmount = oldLine.AllowanceAmount;

                                    }
                                    foreach (var item in btr_request.BusinesstravelRequestRepaymentLines)//冲销明细
                                    {
                                        var newItem = _newObj.BusinesstravelRepaymentLines.New();
                                        newItem.DocEntry = item.DocEntry; newItem.LineNum = item.LineNum;
                                        //;newItem.ObjType=item.ObjectType
                                        //;newItem.VisOrder=item.VisibleOrder
                                        newItem.Version = item.Version;
                                        newItem.Remarks = item.Remarks;
                                        newItem.LineStatus = item.LineStatus;
                                        newItem.Closed = item.Closed;
                                        newItem.Canceled = item.Canceled;
                                        newItem.Amount = item.Amount;
                                        newItem.TotalAmount = item.TotalAmount;
                                        newItem.RepaymentAmount = item.RepaymentAmount;
                                        newItem.LastAmount = item.LastAmount;
                                        newItem.BorrowDate = item.BorrowDate;
                                        newItem.BorrowRequestDocEntry = item.BorrowRequestDocEntry;
                                        newItem.BorrowReason = item.BorrowReason;
                                    }
                                    foreach (var item in btr_request.BusinesstravelRequestDividingLines)//分摊明细
                                    {
                                        var newItem = _newObj.BusinesstravelDividingLines.New();
                                        newItem.DocEntry = item.DocEntry;
                                        newItem.LineNum = item.LineNum;
                                        //newItem.ObjType = item.ObjectType;
                                        //newItem.VisOrder = item.VisibleOrder;
                                        newItem.Version = item.Version;
                                        newItem.Remarks = item.Remarks;
                                        newItem.LineStatus = item.LineStatus;
                                        newItem.Closed = item.Closed;
                                        newItem.Canceled = item.Canceled;
                                        newItem.Amount = item.Amount;
                                        newItem.Count = item.Count;
                                        newItem.CompanyCode = item.CompanyCode;
                                        newItem.InvOrganizationCode = item.InvOrganizationCode;
                                        newItem.UserId = item.UserId;
                                        newItem.DocDate = item.DocDate;
                                    }
                                    var result = parser.Save<IBusinesstravel>(_newObj);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var btr_request1 = (bo as IBusinesstravelRequest);
                                    btr_request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IBusinesstravelRequest>(btr_request1);
                                    if (result1.ResultFlag == false) throw new Exception(result1.ResultMessage);
                                    break;
                                default:
                                    break;
                            }
                            #endregion
                            break;
                        case "ExpendRequest"://支出
                            #region 支出
                            switch ((bo as IApprove).ApproveStatus)
                            {
                                //审批通过后
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    //保存支出单
                                    IExpendRequest extendrequest = (bo as IExpendRequest);
                                    extendrequest.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                                    extendrequest.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                                    var ret = parser.Save<IExpendRequest>(extendrequest);
                                    if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
                                    Expend extend = new Expend();
                                    extend.DocNum = extendrequest.DocNum;
                                    extend.Amount = extendrequest.Amount;
                                    extend.BaseType = extendrequest.ObjectType;
                                    extend.CreateDate = extendrequest.CreateDate;
                                    extend.Creator = extendrequest.Creator;
                                    extend.CreatorId = extendrequest.CreatorId;
                                    extend.ExpendTypeCode = extendrequest.ExpendTypeCode;
                                    extend.ExpendTypeName = extendrequest.ExpendTypeName;
                                    extend.OrganizationCode = extendrequest.OrganizationCode;
                                    extend.OrganizationName = extendrequest.OrganizationName;
                                    extend.Remarks = extendrequest.Remarks;
                                    extend.BaseEntry = extendrequest.DocEntry;
                                    extend.InvCompanyId = extendrequest.InvCompanyId;
                                    extend.CompanyId = extendrequest.CompanyId;
                                    var result = parser.Save<Expend>(extend);
                                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Pending:
                                    break;
                                //拒绝
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    var request1 = (bo as IExpendRequest);
                                    request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
                                    var result1 = parser.Save<IExpendRequest>(request1);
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
                                    borrow.CreateDate = borrowrequest.CreateDate;
                                    borrow.Creator = borrowrequest.Creator;
                                    borrow.CreatorId = borrowrequest.CreatorId;
                                    borrow.isBack = borrowrequest.isBack;
                                    borrow.BackDate = borrowrequest.BackDate;
                                    borrow.CostTypeCode = borrowrequest.CostTypeCode;
                                    borrow.CostTypeName = borrowrequest.CostTypeName;
                                    borrow.BackRemark = borrowrequest.BackRemark;
                                    borrow.CompanyId = borrowrequest.CompanyId;
                                    borrow.CompanyName = borrowrequest.CompanyName;
                                    borrow.InvCompanyId = borrowrequest.InvCompanyId;
                                    borrow.InvCompanyName = borrowrequest.InvCompanyName;
                                    borrow.InvOrganizationCode = borrowrequest.InvOrganizationCode;
                                    borrow.InvOrganizationName = borrowrequest.InvOrganizationName;
                                    borrow.OrganizationCode = borrowrequest.OrganizationCode;
                                    borrow.OrganizationName = borrowrequest.OrganizationName;
                                    borrow.Remarks = borrowrequest.Remarks;
                                    borrow.BaseEntry = borrowrequest.DocEntry;
                                    borrow.OpenAmount = borrowrequest.OpenAmount;
                                    borrow.CloseAmount = borrowrequest.CloseAmount;
                                    borrow._IsApproving = borrowrequest._IsApproving;
                                    borrow.ApprovalCount = borrowrequest.ApprovalCount;
                                    borrow.OriginalDocEntry = borrowrequest.OriginalDocEntry;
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
                                    repayment.CreateDate = repaymentrequest.CreateDate;
                                    repayment.Creator = repaymentrequest.Creator;
                                    repayment.CreatorId = repaymentrequest.CreatorId;
                                    repayment.DocDate = repaymentrequest.DocDate;
                                    repayment.RePayType = repaymentrequest.RePayType;
                                    repayment.RepaymentAmount = repaymentrequest.RepaymentAmount;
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
                                    repayment.BaseEntry = repaymentrequest.DocEntry;
                                    repayment._IsApproving = repaymentrequest._IsApproving;
                                    repayment.ApprovalCount = repaymentrequest.ApprovalCount;
                                    repayment.OriginalDocEntry = repaymentrequest.OriginalDocEntry;
                                    foreach (var item in repaymentrequest.RepaymentRequestLines)//还款明细
                                    {
                                        var newItem = repayment.RepaymentLines.New();
                                        newItem.DocEntry = item.DocEntry;
                                        newItem.LineNum = item.LineNum;
                                        //newItem.ObjType = item.ObjectType;
                                        //newItem.VisOrder = item.VisibleOrder;
                                        newItem.Version = item.Version;
                                        newItem.Remarks = item.Remarks;
                                        newItem.LineStatus = item.LineStatus;
                                        newItem.Closed = item.Closed;
                                        newItem.Canceled = item.Canceled;
                                        newItem.Amount = item.Amount;
                                        newItem.BorrowDate = item.BorrowDate;
                                        newItem.BorrowReason = item.BorrowReason;
                                        newItem.BorrowRequestDocEntry = item.BorrowRequestDocEntry;
                                        newItem.LastAmount = item.LastAmount;
                                        newItem.RepaymentAmount = item.RepaymentAmount;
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

                    MagicBox.Common.WebApi.WebApiMethod.WebApiURL = frpUrl;
                    if (MagicBox.Common.WebApi.WebApiMethod.Login(frpUser, frpPwd))
                    {
                        var obj = new
                        {
                            DocSerialNo = entity.BusinessOrderNo,
                            ApproveStatus = entity.ApproveStatus.ToString()
                        };
                        var json = Newtonsoft.Json.JsonConvert.SerializeObject(obj);
                        var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod("api/PaymentRequest/Approve", json, "application/json", true);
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
                case "BusinesstravelRequest":
                    requestType = "差旅费报销";
                    templatejson = "BusinesstravelRequest.json";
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
