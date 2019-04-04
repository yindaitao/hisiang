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
                                newObj.Imgs = request.Imgs;
                                newObj.DocDate = request.DocDate;
                                newObj.ReimbursementTypeCode = request.ReimbursementTypeCode;
                                newObj.BaseType = request.ObjectType;
                                newObj.BaseEntry = request.DocEntry;
                                foreach (var oldLine in request.ReimbursementRequestLines)
                                {
                                    var newLine = newObj.ReimbursementLines.New();
                                    newLine.LineNum = oldLine.LineNum;
                                    newLine.Remarks = oldLine.Remarks;
                                    newLine.Amount = oldLine.Amount;
                                    newLine.Imgs = oldLine.Imgs;
                                    newLine.DocDate = oldLine.DocDate;
                                    newLine.ReimbursementTypeCode = oldLine.ReimbursementTypeCode;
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
                    default:
                        break;
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

    }
}
