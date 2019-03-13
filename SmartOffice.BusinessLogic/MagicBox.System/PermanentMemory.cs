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
