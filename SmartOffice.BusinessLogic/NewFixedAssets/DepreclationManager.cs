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

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 折旧运行
    /// </summary>
    public class DepreclationManager : DocumentData<Depreclation>
    {
        public DepreclationManager()
        {
            ApproveObjectEvent += DepreclationManager_ApproveObjectEvent;
        }

        private void DepreclationManager_ApproveObjectEvent(Depreclation diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "Depreclation";
                approveNote.BusinessObjectType = "DepreclationViewModel";
                approveNote.BusienssObjectHtml = "Views/Depreclation/Depreclation.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }



        /// <summary>
        /// 单据保存
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(List<Depreclation> entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();

            foreach (var line in entity)
            {
                //创建一条记录，折旧表里
                var EntityNew = new Depreclation();
                EntityNew.CreatorId = currentUserId;
                EntityNew.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                EntityNew.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                EntityNew.CompanyId = "seajet";
                EntityNew.CreateDate = DateTime.Now;
                EntityNew.CreatorId = currentUserId;
                EntityNew.DepreciationAmount = line.DepreciationAmount;
                EntityNew.DepreclationDate = line.DepreclationDate;
                EntityNew.DocEntry = new DepreclationManager().GetMaxDocEntry();
                EntityNew.DocNum = EntityNew.DocEntry.ToString();
                EntityNew.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;
                EntityNew.InvCompanyId = line.InvCompanyId;
                EntityNew.InvOrganizationCode = line.InvOrganizationCode;
                EntityNew.ItemCode = line.ItemCode;
                EntityNew.ItemName = line.ItemName;
                EntityNew.ObjectType = "Depreclation";
                EntityNew.UIStatus = Enumerator.emUIStatus.New;
                var result = parser.Save<Depreclation>(EntityNew);
                if (!result.ResultFlag)
                {
                    throw new Exception("单据保存失败,信息:" + result.ResultMessage.ToString());
                }
            }
            //折旧运行需要生成新的报销单
            //switch ((bo as IApprove).ApproveStatus)
            //{
            //    //审批通过后
            //    case Core.Data.Enumerator.emApproveStatus.Approved:
            //        var request = (bo as IReimbursementRequest);
            //        request.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
            //        request.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
            //        var ret = parser.Save<IReimbursementRequest>(request);
            //        if (ret.ResultFlag == false) { throw new Exception(ret.ResultMessage); }
            //        var newObj = new Reimbursement();
            //        newObj.CreatorId = request.CreatorId;
            //        newObj.CreateDate = request.CreateDate;
            //        newObj.Remarks = request.Remarks;
            //        newObj.OperatingRemarks = request.OperatingRemarks;
            //        newObj.CompanyId = request.CompanyId;
            //        newObj.OrganizationCode = request.OrganizationCode;
            //        newObj.ApproveComments = request.ApproveComments;
            //        newObj.ApprovalCount = request.ApprovalCount;
            //        newObj.BaseType = request.ObjectType;
            //        newObj.BaseEntry = request.DocEntry.ToString();
            //        newObj.DocDate = request.DocDate;
            //        newObj._IsApproving = request._IsApproving;
            //        newObj.ReimbursementType = request.ReimbursementType;
            //        newObj.ShareType = request.ShareType;
            //        newObj.CostTypeCode = request.CostTypeCode;
            //        newObj.CostTypeType = request.CostTypeType;
            //        newObj.VehicleCode = request.VehicleCode;
            //        newObj.PayType = request.PayType;
            //        newObj.IsRepaymentBorrow = request.IsRepaymentBorrow;
            //        newObj.IsRepaymentPrepay = request.IsRepaymentPrepay;
            //        newObj.IsRepaymentCollect = request.IsRepaymentCollect;
            //        newObj.IsRepaymentAccountsPayable = request.IsRepaymentAccountsPayable;
            //        newObj.IsRepaymentReceive = request.IsRepaymentReceive;
            //        newObj.ReimbursementAmount = request.ReimbursementAmount;
            //        newObj.OpenReimbursementAmount = newObj.ReimbursementAmount;
            //        newObj.WriteOffAmount = request.WriteOffAmount;
            //        newObj.Amount = request.Amount;
            //        newObj.BPCode = request.BPCode;
            //        newObj.Bank = request.Bank;
            //        newObj.AccountCode = request.AccountCode;
            //        newObj.AccountName = request.AccountName;
            //        newObj.Currency = request.Currency;
            //        newObj.InvCompanyId = request.InvCompanyId;
            //        newObj.InvOrganizationCode = request.InvOrganizationCode;
            //        newObj.IsDepleteMangement = request.IsDepleteMangement;
            //        newObj.InvDate = request.InvDate;
            //        newObj.PersonName = request.PersonName;
            //        newObj.EmployeePersonId = request.EmployeePersonId;
            //        newObj.IsWaitInvoice = request.IsWaitInvoice;
            //        //如果报销申请支付方式选择了“无需支付”，财务报销单从哪里付直接赋值“无需支付”
            //        if (request.PayType == SmartOffice.Enumerator.emPayType.NoPayment)
            //        {
            //            newObj.PaymentType = SmartOffice.Enumerator.emPaymentType.NoNeedPay;
            //        }

            //        #region 序列号
            //        var serial = new SerialNumberManager();
            //        var serialResult = serial.GetDocSerialNumber(newObj.ObjectType, parser);
            //        if (serialResult.RecordCount == 1)
            //        {
            //            newObj.DocNum = serialResult.data.ToString();
            //            var saveSerial = serial.SaveDocSerialNumber(parser, newObj.ObjectType, newObj.DocNum);
            //        }
            //        #endregion
            //        foreach (var oldLine in request.ReimbursementRequestLines)
            //        {
            //            var newLine = newObj.ReimbursementLines.New();
            //            newLine.LineNum = oldLine.LineNum;
            //            newLine.ReimbursementTypeCode = oldLine.ReimbursementTypeCode;
            //            newLine.Remarks = oldLine.Remarks;
            //            newLine.Amount = oldLine.Amount;
            //            newLine.Count = oldLine.Count;
            //            newLine.VatCode = oldLine.VatCode;
            //            newLine.VatRate = oldLine.VatRate;
            //            newLine.Currency = oldLine.Currency;
            //            newLine.ImgName = oldLine.ImgName;
            //            newLine.Imgs = oldLine.Imgs;
            //            newLine.InvoiceDate = oldLine.InvoiceDate;
            //            newLine.InvoiceNo = oldLine.InvoiceNo;
            //            newLine.InvoiceCode = oldLine.InvoiceCode;
            //            newLine.AmountBeforeVat = oldLine.AmountBeforeVat;
            //            newLine.AmountVat = oldLine.AmountVat;
            //        }
            //        //冲销明细----应付款
            //        foreach (var item in request.ReimbursementRequestAccountsPayableLines)
            //        {
            //            var newItem = newObj.ReimbursementAccountsPayableLines.New();
            //            newItem.LineNum = item.LineNum;
            //            newItem.Remarks = item.Remarks;
            //            newItem.Amount = item.Amount;
            //            newItem.OpenAmount = item.OpenAmount;
            //            newItem.BaseType = item.BaseType;
            //            newItem.BaseEntry = item.BaseEntry;
            //        }
            //        //冲销明细----借款
            //        foreach (var item in request.ReimbursementRequestRepaymentLines)
            //        {
            //            var newItem = newObj.ReimbursementRepaymentLines.New();
            //            newItem.LineNum = item.LineNum;
            //            newItem.Remarks = item.Remarks;
            //            newItem.Amount = item.Amount;
            //            newItem.OpenAmount = item.OpenAmount;
            //            newItem.BaseType = item.BaseType;
            //            newItem.BaseEntry = item.BaseEntry;
            //        }
            //        //冲销明细----预付款
            //        foreach (var item in request.ReimbursementRequestPrepaymentLines)
            //        {
            //            var newItem = newObj.ReimbursementPrepaymentLines.New();
            //            newItem.LineNum = item.LineNum;
            //            newItem.Remarks = item.Remarks;
            //            newItem.Amount = item.Amount;
            //            newItem.OpenAmount = item.OpenAmount;
            //            newItem.BaseType = item.BaseType;
            //            newItem.BaseEntry = item.BaseEntry;
            //        }
            //        //冲销明细---收款
            //        foreach (var item in request.ReimbursementRequestCollectionLines)
            //        {
            //            var newItem = newObj.ReimbursementCollectionLines.New();
            //            newItem.LineNum = item.LineNum;
            //            newItem.Remarks = item.Remarks;
            //            newItem.Amount = item.Amount;
            //            newItem.OpenAmount = item.OpenAmount;
            //            newItem.BaseType = item.BaseType;
            //            newItem.BaseEntry = item.BaseEntry;
            //        }
            //        //冲销明细---预收款
            //        foreach (var item in request.ReimbursementRequestAdvanceReceiveLines)
            //        {
            //            var newItem = newObj.ReimbursementAdvanceReceiveLines.New();
            //            newItem.LineNum = item.LineNum;
            //            newItem.Remarks = item.Remarks;
            //            newItem.Amount = item.Amount;
            //            newItem.OpenAmount = item.OpenAmount;
            //            newItem.BaseType = item.BaseType;
            //            newItem.BaseEntry = item.BaseEntry;
            //        }
            //        //分摊明细
            //        foreach (var item in request.ReimbursementRequestDividingLines)
            //        {
            //            var newItem = newObj.ReimbursementDividingLines.New();
            //            newItem.LineNum = item.LineNum;
            //            newItem.Remarks = item.Remarks;
            //            newItem.Amount = item.Amount;
            //            newItem.Count = item.Count;
            //            newItem.InvOrganizationCode = item.InvOrganizationCode;
            //            newItem.EmployeeId = item.EmployeeId;
            //            newItem.DocDate = item.DocDate;
            //        }
            //        foreach (var attLine in request.ReimbursementRequestAttLines)
            //        {
            //            var newAttLine = newObj.ReimbursementAttLines.New();
            //            newAttLine.LineNum = attLine.LineNum;
            //            newAttLine.Remarks = attLine.Remarks;
            //            newAttLine.ImgName = attLine.ImgName;
            //            newAttLine.Imgs = attLine.Imgs;
            //            newAttLine.UploadUserId = attLine.UploadUserId;
            //            newAttLine.UploadDate = attLine.UploadDate;
            //        }
            //        var result = parser.Save<IReimbursement>(newObj);
            //        if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            //        break;
            //    case Core.Data.Enumerator.emApproveStatus.Pending:
            //        break;
            //    //拒绝
            //    case Core.Data.Enumerator.emApproveStatus.Rejected:
            //        var request1 = (bo as IReimbursementRequest);
            //        request1.Approve = Core.Data.Enumerator.emYesOrNo.No;
            //        var result1 = parser.Save<IReimbursementRequest>(request1);
            //        if (result1.ResultFlag == false) throw new Exception(result1.ResultMessage);
            //        break;
            //    default:
            //        break;
            //}
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

    }
}
