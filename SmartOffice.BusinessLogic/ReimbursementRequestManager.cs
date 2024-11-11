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
    /// 报销申请单
    /// </summary>
    public class ReimbursementRequestManager : DocumentData<ReimbursementRequest>
    {
        public ReimbursementRequestManager()
        {
            ApproveObjectEvent += ReimbursementRequestManager_ApproveObjectEvent;
        }

        private void ReimbursementRequestManager_ApproveObjectEvent(ReimbursementRequest entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "ReimbursementRequest";
                flowEntity.BusinessObjectType = "ReimbursementRequestViewModel";
                flowEntity.BusienssObjectHtml = "Views/ReimbursementRequest/ReimbursementRequest.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;
                //需支付金额
                flowEntity.ref1 = entity.ReimbursementAmount.ToString();
                flowEntity.DocDate = entity.DocDate.ToString("yyyy-MM-dd HH:mm:ss");
                flowEntity.CostTypeName = entity.CostTypeName;
                if (entity.ReimbursementRequestLines.Count() > 0)
                {
                    flowEntity.ReimTypeName = entity.ReimbursementRequestLines.FirstOrDefault().ReimbursementTypeName;
                }
                flowEntity.Amount = entity.Amount.ToString();
                var bp = MagicBoxSystemUtilities.GetBusinessObject<IBusinessPartner>(new BusinessObjectParser(), "BPCode", entity.BPCode);
                if (bp != null)
                {
                    flowEntity.ref3 = bp.BPName;
                }

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        private string approveContent(ReimbursementRequest entity)
        {
            var ReimbursementType = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emReimbursementTypeNew), entity.ReimbursementType);
            #region 车辆信息
            var vehicaleInfo = string.Empty;
            if (string.IsNullOrEmpty(entity.VehicleCode) == false)
            {
                var Vehicale = MagicBoxSystemUtilities.GetBusinessObject<IVehicleManagement>(new BusinessObjectParser(), "Code", entity.VehicleCode);

                vehicaleInfo = $";车辆信息：{Vehicale.PlateNumber} - {Vehicale.Name}";
            }
            #endregion
            #region wechat message template
            var approveCount = SmartOffice.Common.GetApprovalCountString(entity.ApprovalCount);
            var creator = UserManager.GetUser(entity.CreatorId).UserName;
            #region 金额处理
            var amountString = string.Empty;
            var costtype = MagicBoxSystemUtilities.GetBusinessObject<ICostType>(new BusinessObjectParser(), "Code", entity.CostTypeCode);
            if (costtype.Type == Enumerator.emCostType.BackupCash)
            {
                amountString = $"金额：{entity.ReimbursementAmount.ToString()}";
            }
            else
            {
                amountString = $"报销金额：{entity.ReimbursementAmount.ToString()}";
                amountString += entity.WriteOffAmount > 0 ? $";冲销金额：{entity.WriteOffAmount.ToString()}" : "";
                amountString += entity.Amount > 0 ? $";需支付金额：{entity.Amount.ToString()}" : "";
            }
            var PersonName = "";
            if (!string.IsNullOrEmpty(entity.EmployeePersonId))
            {
                PersonName = " - " + entity.EmployeePersonName;
            }
            else
            {
                PersonName = "";
            }
            #endregion
            var PayTypeName = "";
            foreach (var item in entity.ReimbursementRequestLines)
            {
                PayTypeName = "";
                PayTypeName = item.ReimbursementTypeName;
            }
            //审核内容
            var content = $@"{approveCount}报销申请：{entity.DocEntry.ToString()};
报销日期：{entity.DocDate.ToString("yyyy-MM-dd")}
报销类型：{ReimbursementType}+{PersonName}
费用类型：{entity.CostTypeName}{vehicaleInfo}
{amountString}
费用明细：{PayTypeName}
备注：{entity.Remarks} - {entity.OperatingRemarks}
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
        public WebApiResponse ApproveingSave(ReimbursementRequest Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            checkEntityInfo(new BusinessObjectParser(), Entity);
            var amount = Entity.ReimbursementAmount.ToString();
            var payAmount = Entity.Amount.ToString();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Entity.DocEntry;
            con.Relationship = Relationship.AND;
            var res = parser.Search<ReimbursementRequestDividingLine>(cri);
            if (res.ResultFlag == false) throw new Exception(res.ResultMessage);

            Logger.Writer("根据单据号获取到数据库中存在的分摊明细");
            Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(res.BusinessObjects));

            //如果单据状态是新增，不需要删除明细这一步，修改才需要
            if (Entity.UIStatus == Enumerator.emUIStatus.Modify)
            {
                foreach (var item in res.BusinessObjects)
                {

                    item.Delete();
                    var resa = parser.Save<ReimbursementRequestDividingLine>(item);
                    if (resa.ResultFlag == false) throw new Exception(resa.ResultMessage);
                }
            }  
            var n = 1;
            Logger.Writer("从前台传过来的 分摊明细");
            Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(Entity.ReimbursementRequestDividingLines));
            foreach (var line in Entity.ReimbursementRequestDividingLines)
            {
                line.LineNum = n;
                line.VisibleOrder = n;
                line.UIStatus = Enumerator.emUIStatus.New;
                line.Version = 1;
                n++;
            }
            Logger.Writer("最终保存前的 报销单数据");
            Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(Entity.ReimbursementRequestDividingLines));
            return ApproveingSave(Entity, currentUserId, approveContent, amount, payAmount);
        }

        /// <summary>
        /// 添加单据
        /// 进审批流
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(ReimbursementRequest entity, int currentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                checkEntityInfo(parser, entity);
                var invDic = checkInvoice(entity.ReimbursementRequestLines);
                try
                {
                    parser.BeginTransaction();
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.DocEntry;
                    con.Relationship = Relationship.AND;
                    var res = parser.Search<ReimbursementRequestDividingLine>(cri);
                    if (res.ResultFlag == false) throw new Exception(res.ResultMessage);
                    Logger.Writer("根据单据号获取到数据库中存在的分摊明细"); 
                    Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(res.BusinessObjects));
                    
                    //如果单据状态是新增，不需要删除明细这一步，修改才需要
                    if (entity.UIStatus == Enumerator.emUIStatus.Modify) {
                        foreach (var item in res.BusinessObjects)
                        {
                            item.Delete();
                            var resa = parser.Save<ReimbursementRequestDividingLine>(item);
                            if (resa.ResultFlag == false) throw new Exception(resa.ResultMessage);
                        }
                    }
                    var n = 1;
                    Logger.Writer("从前台传过来的 分摊明细");
                    Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(entity.ReimbursementRequestDividingLines));
                    foreach (var line in entity.ReimbursementRequestDividingLines)
                    {
                        line.LineNum = n;
                        line.VisibleOrder = n;
                        line.UIStatus = Enumerator.emUIStatus.New;
                        line.Version = 1;
                        if (entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.No) {
                            //非作废的情况,验证：判断是否有离职的
                            var criE = new Criteria();
                            var conE = criE.Conditions.New();
                            conE.FieldName = "EmployeeId";
                            conE.Operation = emOperateSymbol.EQUAL;
                            conE.ConditionValue = line.EmployeeId;
                            conE.Relationship = Relationship.AND;
                            var resE = parser.Search<Employee>(criE);
                            if (resE.ResultFlag == false) throw new Exception(resE.ResultMessage);
                            if (resE.BusinessObjects.Count == 0)
                            {
                                throw new Exception("员工不存在，请检查");
                            }
                            var emp = resE.BusinessObjects.FirstOrDefault();
                            if (emp.EmployeeStatus == Enumerator.emEmployeeStatus.LeaveJob || emp.EmployeeStatus == Enumerator.emEmployeeStatus.LeaveJobWaitSalary)
                            {  //离职或者离职待薪
                                throw new Exception("员工工号为" + line.EmployeeId + "；姓名为" + line.EmployeeName + "已离职，请核查分摊明细");
                            }
                        }
                        n++;
                    }
                    Logger.Writer("最终保存前的 报销单数据");
                    Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(entity.ReimbursementRequestDividingLines));
                    checkInvalid(parser, entity);
                    if (entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes) {
                        #region 折旧运行之后生成的报销申请作废时  对应月份折旧数据删除
                        if (!string.IsNullOrEmpty(entity.ReimbursementRequestLines.FirstOrDefault().AssetCode))
                        {
                            foreach (var inner in entity.ReimbursementRequestLines)
                            {
                                var criD = new Criteria();
                                var conD = criD.Conditions.New();
                                conD.FieldName = "ItemCode";
                                conD.ConditionType = emConditionType.FieldValue;
                                conD.Operation = emOperateSymbol.EQUAL;
                                conD.ConditionValue = inner.AssetCode;
                                conD.Relationship = Relationship.AND;
                                conD = criD.Conditions.New();
                                conD.FieldName = "DepreclationDate";
                                conD.ConditionType = emConditionType.FieldValue;
                                conD.Operation = emOperateSymbol.EQUAL;
                                conD.ConditionValue = Convert.ToDateTime(entity.InvDate + "-01");
                                conD.Relationship = Relationship.AND;
                                var resD = parser.Search<Depreclation>(criD);
                                if (resD.ResultFlag == false) throw new Exception("查询折旧数据时错误：" + resD.ResultMessage);
                                var resDResult = resD.BusinessObjects.FirstOrDefault();
                                resDResult.UIStatus = Enumerator.emUIStatus.Delete;
                                var resDepResult = parser.Save<Depreclation>(resDResult);
                                if (resDepResult.ResultFlag == false) { throw new Exception("删除折旧记录错误:" + resDepResult.ResultMessage); }
                            }
                        }
                        #endregion
                    }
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
            catch (Exception ex)
            {
                throw ex;
            }
        }
        /// <summary>
        /// 检查单据是否作废
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="entity"></param>
        private void checkInvalid(BusinessObjectParser parser, ReimbursementRequest entity)
        {
            var prepepayList = new List<SmartOffice.Common.PeprepaymentRepay>();

            if (entity.CostTypeCode != null)
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "Code";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.CostTypeCode;
                con.Relationship = Relationship.AND;

                con = cri.Conditions.New();
                con.FieldName = "Activated";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = 'Y';
                con.Relationship = Relationship.AND;

                var result = parser.Search<CostType>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                if (result.BusinessObjects.Count == 0)
                {
                    throw new Exception("费用类型不存在，请检查");
                }
            }
            foreach (var ivn in entity.ReimbursementRequestLines)
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "ReimbursementTypeCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ivn.ReimbursementTypeCode;
                con.Relationship = Relationship.AND;

                con = cri.Conditions.New();
                con.FieldName = "Activated";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = 'Y';
                con.Relationship = Relationship.AND;

                var result = parser.Search<ReimbursementType>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                if (result.BusinessObjects.Count == 0)
                {
                    throw new Exception("费用名称不存在，请检查");
                }
            }
        }
        /// <summary>
        /// /检查单据信息
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="entity"></param>
        private void checkEntityInfo(BusinessObjectParser parser, ReimbursementRequest entity)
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
            foreach (var ivn in entity.ReimbursementRequestLines)
            {
                if (string.IsNullOrEmpty(ivn.AssetCode)) {//固定资产编码为空(没有资产化--》采购资产)，如果资产名称已存在，不让保存，重新输入名称
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "AssetName";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = ivn.AssetName;
                    con.Relationship = Relationship.AND;

                    con = cri.Conditions.New();
                    con.FieldName = "Activated";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = 'Y';
                    con.Relationship = Relationship.AND;

                    var result = parser.Search<FixedAssets>(cri);
                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                    if (result.BusinessObjects.Count > 0)
                    {
                        throw new Exception("固定资产 '"+ ivn.AssetName + "' 已存在，请重新输入资产名称");
                    }
                }
            }
            //if (entity.Amount < 0)
            //{
            //    throw new Exception("需支付金额不能小于0，请检查");
            //}

            #region 判断分摊金额是否等报销金额
            if (entity.ReimbursementType == Enumerator.emReimbursementType.Share) //公司费用
            {
                if (entity.CostTypeCode != "GDZCTX1" && entity.CostTypeCode != "GDZCTX2" && entity.CostTypeCode != "GDZCTX3") {
                    if (entity.ReimbursementRequestDividingLines.ToList().FindAll(key => key.UIStatus != Enumerator.emUIStatus.Delete).Sum(key => key.Amount) != entity.ReimbursementAmount)
                    {
                        throw new Exception("分摊金额不等于报销金额，请检查");
                    }
                }
            }
            #endregion
            #region 判断是否有借款，冲销金额是否大于借款金额
            checkRePayment(parser, entity);
            checkPeprePayment(parser, entity);
            #endregion
        }

        /// <summary>
        /// 判断是否有预付款，冲销金额是否大于借款金额
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="entity"></param>
        private void checkPeprePayment(BusinessObjectParser parser, ReimbursementRequest entity)
        {

            var prepepayList = new List<SmartOffice.Common.PeprepaymentRepay>();
            foreach (var line in entity.ReimbursementRequestPrepaymentLines.Where(l => l.UIStatus != Enumerator.emUIStatus.Delete))
            {
                var rb = new SmartOffice.Common.PeprepaymentRepay
                {
                    prepayEntry = line.BaseEntry,
                    Amount = line.Amount
                };
                var borrow = prepepayList.Where(key => key.prepayEntry == line.BaseEntry).FirstOrDefault();
                if (borrow == null)
                {
                    prepepayList.Add(rb);
                }
                else
                {
                    borrow.Amount += line.Amount;
                }
            }
            foreach (var line in prepepayList)
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = line.prepayEntry;
                var result = parser.Search<IPePrePayment>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                var pePrePayment = result.BusinessObjects.FirstOrDefault();
                if (pePrePayment == null) throw new Exception("借款单不存在，请检查");
                if (pePrePayment.OpenCollAmount < line.Amount)
                {
                    throw new Exception("您冲销的金额，已大于您的预付款金额，请检查");
                }
            }
        }

        /// <summary>
        /// 判断是否有借款，冲销金额是否大于借款金额
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="entity"></param>
        private void checkRePayment(BusinessObjectParser parser, ReimbursementRequest entity)
        {
            var borrowList = new List<SmartOffice.Common.RepaymentBorrow>();
            foreach (var line in entity.ReimbursementRequestRepaymentLines.Where(l => l.UIStatus != Enumerator.emUIStatus.Delete))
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
                if (borrow.OpenAmount < line.Amount)
                {
                    throw new Exception("您冲销的金额，已大于您的借款金额，请检查");
                }
            }
        }

        /// <summary>
        /// 检查发票是否重复
        /// </summary>
        /// <param name="list"></param>
        /// <returns></returns>
        private List<invList> checkInvoice(IReimbursementRequestLines list)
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
        /// 保存发票信息
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveInvoice(ReimbursementRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var invDic = checkInvoice(entity.ReimbursementRequestLines);
                try
                {
                    parser.BeginTransaction();
                    var secResult = parser.Save<IReimbursementRequest>(entity);
                    if (secResult.ResultFlag == false) throw new Exception("错误:" + secResult.ResultMessage);

                    //检查发票是否存在
                    SmartOffice.Common.CheckInvoiceCodeExists(parser, entity.ObjectType, entity.DocEntry, invDic);

                    #region 发票信息回写到报销申请单
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "BaseEntry";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.DocEntry;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "BaseType";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.ObjectType;
                    var resultSearch = parser.Search<IReimbursement>(cri);
                    if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                    var reim = resultSearch.BusinessObjects.FirstOrDefault();
                    if (reim != null)
                    {
                        foreach (var inv in entity.ReimbursementRequestLines)
                        {
                            var line = reim.ReimbursementLines.Where(key => key.LineNum == inv.LineNum).FirstOrDefault();
                            line.Imgs = inv.Imgs;
                            line.ImgName = inv.ImgName;
                            line.InvoiceDate = inv.InvoiceDate;
                            line.AmountBeforeVat = inv.AmountBeforeVat;
                            line.AmountVat = inv.AmountVat;
                            line.InvoiceCode = inv.InvoiceCode;
                            line.InvoiceNo = inv.InvoiceNo;
                        }
                        reim.IsWaitInvoice = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                        var resultSave = parser.Save<IReimbursement>(reim);
                        if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    }
                    #endregion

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
            catch (Exception ex)
            {
                throw ex;
            }
        }

    }

}
