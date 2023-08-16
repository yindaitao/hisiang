using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    public class BusinessTravelRequestManager : DocumentData<BusinessTravelRequest>
    {
        public BusinessTravelRequestManager()
        {
            ApproveObjectEvent += BusinessTravelRequestManager_ApproveObjectEvent;
        }

        private void BusinessTravelRequestManager_ApproveObjectEvent(BusinessTravelRequest entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "BusinessTravelRequest";
                flowEntity.BusinessObjectType = "BusinessTravelRequestViewModel";
                flowEntity.BusienssObjectHtml = "Views/BusinessTravelRequest/BusinessTravelRequest.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;

                flowEntity.ref1 = entity.ReimbursementAmount.ToString();//报销金额
                flowEntity.DocDate = entity.DocDate.ToString("yyyy-MM-dd HH:mm:ss");
                flowEntity.CostTypeName = entity.CostTypeName;
                if (entity.BusinessTravelRequestLines.Count() > 0)
                {
                    flowEntity.ReimTypeName = entity.BusinessTravelRequestLines.FirstOrDefault().ReimbursementTypeName;
                }
                flowEntity.Amount = entity.Amount.ToString();
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        private string approveContent(BusinessTravelRequest entity)
        {
            var ReimbursementType = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emReimbursementType), entity.ReimbursementType);

            #region wechat message template
            var approveCount = SmartOffice.Common.GetApprovalCountString(entity.ApprovalCount);
            var creator = UserManager.GetUser(entity.CreatorId).UserName;
            var days = entity.Days <= 0 ? "" : ";出差天数：" + entity.Days.ToString() + "天";
            //var AllowanceAmount = entity.AllowanceAmount <= 0 ? "" : ";补助金额：" + entity.AllowanceAmount.ToString() + ";";
            #region 金额处理
            var amountString = string.Empty;
            amountString = $"报销金额：{entity.ReimbursementAmount.ToString()}";
            amountString += entity.WriteOffAmount > 0 ? $";冲销金额：{entity.WriteOffAmount.ToString()}" : "";
            amountString += entity.Amount > 0 ? $";需支付金额：{entity.Amount.ToString()}" : "";
            amountString += @"
";
            var PersonName = "";
            if (!string.IsNullOrEmpty(entity.EmployeePersonId))
            {
                PersonName = " "+entity.EmployeePersonName;
            }
            else
            {
                PersonName = "";
            }
            #endregion
            //审核内容
            var content = $@"{approveCount}报销申请：{entity.DocEntry.ToString()};
报销日期：{entity.DocDate.ToString("yyyy-MM-dd")}
报销类型：{ReimbursementType}+{PersonName};
费用明细：{entity.CostTypeName}
出差事由：{entity.Reasons}{days}
{amountString}
备注：{entity.Remarks}
申请人：{creator}
所属公司：{entity.InvCompanyName}；所属部门：{entity.InvOrganizationName}
提交日期：{entity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss.fff")}
";
            #endregion
            return content;
        }

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ApproveingSave(BusinessTravelRequest Entity, int currentUserId)
        {
            tripStatus(new BusinessObjectParser(),Entity);
            checkEntityInfo(new BusinessObjectParser(), Entity);
            var amount = Entity.ReimbursementAmount.ToString();
            var payAmount = Entity.Amount.ToString();
            return ApproveingSave(Entity, currentUserId, approveContent, amount, payAmount);
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(BusinessTravelRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            checkEntityInfo(parser, entity);
            var invDic = checkInvoice(entity.BusinessTravelRequestLines);
            try
            {
                parser.BeginTransaction();
                tripStatus(parser,entity);
                SaveInApprove(parser, entity, currentUserId);
                //检查发票是否存在
                SmartOffice.Common.CheckInvoiceCodeExists(parser, entity.ObjectType, entity.DocEntry, invDic);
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
        /// 出差申请状态调整
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="entity"></param>
        private void tripStatus(BusinessObjectParser parser, BusinessTravelRequest entity)
        {
            #region 保存时检查出差单号和数据库是否一致，不一致处理一下出差申请状态
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.DocEntry;
            var result = parser.Search<IBusinessTravelRequest>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var bus = result.BusinessObjects.FirstOrDefault();
            if (bus != null) {
                if (bus.TripEntry != entity.TripEntry && bus.TripEntry != 0)
                {
                    var criTrip = new Criteria();
                    var conTrip = criTrip.Conditions.New();
                    conTrip.FieldName = "DocEntry";
                    conTrip.Operation = emOperateSymbol.EQUAL;
                    conTrip.ConditionValue = bus.TripEntry;
                    var resultTrip = parser.Search<ITrip>(criTrip);
                    if (resultTrip.ResultFlag == false) throw new Exception(resultTrip.ResultMessage);
                    var trip = resultTrip.BusinessObjects.FirstOrDefault();
                    trip.IsBusinessTravel = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    var res = parser.Save<ITrip>(trip);
                }
            }
            #endregion
            #region 处理保存时关联的出差单的状态
            if (entity.TripEntry != 0)
            {
                var criTrip1 = new Criteria();
                var conTrip1 = criTrip1.Conditions.New();
                conTrip1.FieldName = "DocEntry";
                conTrip1.Operation = emOperateSymbol.EQUAL;
                conTrip1.ConditionValue = entity.TripEntry;
                var resultTrip1 = parser.Search<ITrip>(criTrip1);
                if (resultTrip1.ResultFlag == false) throw new Exception(resultTrip1.ResultMessage);
                var trip1 = resultTrip1.BusinessObjects.FirstOrDefault(); 
                if (trip1 == null) throw new Exception("出差单不存在，请检查");
                trip1.IsBusinessTravel = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                var res1 = parser.Save<ITrip>(trip1);
            }
            #endregion

        }


        /// <summary>
        /// 检查发票是否重复
        /// </summary>
        /// <param name="list"></param>
        /// <returns></returns>
        private List<invList> checkInvoice(IBusinessTravelRequestLines list)
        {
            var invDic = new List<invList>();
            foreach (var inv in list)
            {
                if (String.IsNullOrEmpty(inv.InvoiceCode) && String.IsNullOrEmpty(inv.InvoiceNo))
                {
                    continue;
                }
                if (invDic.Where(key => key.InvoiceCode == inv.InvoiceCode && key.InvoiceNo == inv.InvoiceNo).Count() <= 0)
                {
                    invDic.Add(new invList { InvoiceCode = inv.InvoiceCode, InvoiceNo = inv.InvoiceNo });
                }
                else
                {
                    throw new Exception($"此发票号码在当前单据中重复，发票不允许重复使用，请检查单据。\r\n 发票代码为【{inv.InvoiceCode}】发票号码为【{inv.InvoiceNo}】");
                }
            }
            return invDic;
        }

        /// <summary>
        /// 检查单据信息
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="entity"></param>
        private void checkEntityInfo(BusinessObjectParser parser, BusinessTravelRequest entity)
        {
            if (string.IsNullOrEmpty(entity.CostTypeCode))
            {
                throw new Exception("费用类型不允许为空，请检查");
            }
            if (string.IsNullOrEmpty(entity.InvCompanyId))
            {
                throw new Exception("请选择所属公司");
            }
            if (string.IsNullOrEmpty(entity.InvOrganizationCode))
            {
                throw new Exception("请选择所属部门");
            }
            if (entity.Amount < 0)
            {
                throw new Exception("需支付金额不能小于0，请检查");
            }
            #region 判断分摊金额是否等报销金额
            if (entity.ReimbursementType == Enumerator.emReimbursementType.Share)
            {
                if (entity.BusinessTravelRequestDividingLines.ToList().FindAll(key => key.UIStatus != Enumerator.emUIStatus.Delete).Sum(key => key.Amount) != entity.ReimbursementAmount)
                {
                    throw new Exception("分摊金额不等于报销金额，请检查");
                }
            }
            #endregion

            #region 判断是否有借款，冲销金额是否大于借款金额
            checkRePayment(parser, entity);
            #endregion
        }

        /// <summary>
        /// 判断是否有借款，冲销金额是否大于借款金额
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="entity"></param>
        private void checkRePayment(BusinessObjectParser parser, BusinessTravelRequest entity)
        {

            var borrowList = new List<SmartOffice.Common.RepaymentBorrow>();
            foreach (var line in entity.BusinessTravelRequestRepaymentLines)
            {
                var rb = new SmartOffice.Common.RepaymentBorrow
                {
                    borrowEntry = line.BaseEntry,
                    Amount = line.Amount
                };
                var borrow = borrowList.Where(key => key.borrowEntry == line.BaseEntry).FirstOrDefault();
                if (borrow == null)
                {
                    borrowList.Add(rb);
                }
                else
                {
                    borrow.Amount += line.Amount;
                }
            }
            foreach (var line in borrowList)
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = line.borrowEntry;
                var result = parser.Search<IBorrow>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                var borrow = result.BusinessObjects.FirstOrDefault();
                if (borrow == null) throw new Exception("借款单不存在，请检查");
                if (borrow.OpenAmount <= line.Amount)
                {
                    throw new Exception("您冲销的金额，已大于您的借款金额，请检查");
                }
            }
        }

    }
}
