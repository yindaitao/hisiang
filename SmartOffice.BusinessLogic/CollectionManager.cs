using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static SmartOffice.Common;
using MagicBox.Log;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 收款单
    /// </summary>
    public class CollectionManager : DocumentData<Collection>
    {
        public CollectionManager()
        {
            ApproveObjectEvent += CollectionManager_ApproveObjectEvent;
        }

        private void CollectionManager_ApproveObjectEvent(ICollection entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "Collection";
                flowEntity.BusinessObjectType = "CollectionViewModel";
                flowEntity.BusienssObjectHtml = "Views/Collection/Collection.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;
                flowEntity.ref1 = entity.Amount.ToString();
                flowEntity.DocDate = entity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss");
                flowEntity.CostTypeName = entity.CostTypeName;
                //借款没有费用明细
                flowEntity.Amount = entity.Amount.ToString();
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }


        private string approveContent(ICollection entity)
        {
            #region wechat message template
            var approveCount = SmartOffice.Common.GetApprovalCountString(entity.ApprovalCount);
            var creator = UserManager.GetUser(entity.CreatorId).UserName;
            var costtype = MagicBoxSystemUtilities.GetBusinessObject<ICostType>(new BusinessObjectParser(), "Code", entity.CostTypeCode);
            #endregion
            var PayTypeName = "";
            if (entity.PayType == Enumerator.emPayType.ToRequestUser)
            {
                PayTypeName = "转账给申请人";
            }
            else if (entity.PayType == Enumerator.emPayType.ToThirdUser)
            {
                PayTypeName = "转账给第三人(需备注)";
            }
            else if (entity.PayType == Enumerator.emPayType.BankToUser)
            {
                PayTypeName = "银行转账(需备注)";
            }
            else if (entity.PayType == Enumerator.emPayType.MoneyToUser)
            {
                PayTypeName = "现金支付";
            }
            else if (entity.PayType == Enumerator.emPayType.Repayment)
            {
                PayTypeName = "冲借款";
            }
            else if (entity.PayType == Enumerator.emPayType.ToUserByInvonice)
            {
                PayTypeName = "按发票汇款";
            }
            else if (entity.PayType == Enumerator.emPayType.ToBank)
            {
                PayTypeName = "银行托收";
            }
            else if (entity.PayType == Enumerator.emPayType.RequestCheque)
            {
                PayTypeName = "申请支票";
            }
            else if (entity.PayType == Enumerator.emPayType.OtherMoneyPay)
            {
                PayTypeName = "其他现金支付";
            }
            else if (entity.PayType == Enumerator.emPayType.OtherBankPay)
            {
                PayTypeName = "其他银行汇款";
            }
            else if (entity.PayType == Enumerator.emPayType.NoPayment)
            {
                PayTypeName = "无需支付";
            }
            else if (entity.PayType == Enumerator.emPayType.BankToIn)
            {
                PayTypeName = "银行转入(收款)";
            }
            //审核内容
            var content = $@"{approveCount}收款单：{entity.DocNum.ToString()};
单据日期：{entity.DocDate.ToString("yyyy-MM-dd")}
费用类型：{entity.CostTypeName}
支付方式：{PayTypeName}  收款金额：{entity.Amount.ToString()}
备注：{entity.Remarks} - {entity.OtherTip}
申请人：{creator}
记账公司：{entity.InvCompanyName}；所属部门：{entity.InvOrganizationName}
";
            return content;
        }

        /// <summary>
        /// 获取当前用户未清的数据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCollectionList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return GetRecordsForCompany(cri, currentUserId);
        }

        /// <summary>
        /// 获取当前记账公司和收款公司相同的未清的预付款余额
        /// </summary>
        /// <param name="invCompany"></param>
        /// <returns></returns>
        public WebApiResponse GetCollectBalance(String invCompany)
        {
            var sql = $@"EXEC GetCollectBalance '{invCompany.ToString()}'";
            var parser = new BusinessObjectParser();
            var result = parser.ExecuteScalar(sql);
            var balance = Convert.ToDecimal(string.IsNullOrEmpty(result.ToString()) ? "0" : result.ToString());
            return new WebApiResponse
            {
                RecordCount = 1,
                data = balance
            };
        }

        /// <summary>
        /// 获取当前记账公司相同的未清的预付款数据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetOpenCollectList(WebApiRequest request, int currentUserId)
        {
            //var parser = new BusinessObjectParser();
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri.Conditions.Count > 0)
            {
                var conlast = cri.Conditions.LastOrDefault();
                if (conlast.Relationship == null)
                {
                    conlast.Relationship = Relationship.AND;
                }
            }
            var con = cri.Conditions.New();
            con.FieldName = "Canceled";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "N";
            con.Relationship = Relationship.AND;

            //con = cri.Conditions.New();
            //con.FieldName = "Closed";
            //con.Operation = emOperateSymbol.EQUAL;
            //con.ConditionValue = "Y";
            //con.Relationship = Relationship.AND;

            //con = cri.Conditions.New();
            //con.FieldName = "DocStatus";
            //con.Operation = emOperateSymbol.EQUAL;
            //con.ConditionValue = "C";
            //con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "OpenReiAmount";
            con.Operation = emOperateSymbol.GRATER_THAN;
            con.ConditionValue = 0;
            con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "BaseEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "-999";
            con.Relationship = Relationship.AND;

            //利息收入不显示
            con = cri.Conditions.New();
            con.FieldName = "CostTypeCode";
            con.Operation = emOperateSymbol.NOT_EQUAL;
            con.ConditionValue = "LXSR";
            con.Relationship = Relationship.AND;

            return Search(cri);

            //var results = parser.Search<Collection>(cri);
            //if (!results.ResultFlag)
            //{
            //    throw new Exception(results.ResultMessage);
            //}
            //var ct = parser.SearchCounter<Collection>(cri);

            //return new WebApiResponse
            //{
            //    data=results.BusinessObjects,
            //    RecordCount = ct
            //};
            //return GetRecordsForCurrentUser(cri, currentUserId);
        }


        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Collection Entity, int currentUserId, emSaveMethod method)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                #region 重新获取凭证号，并做更新
                if (method == emSaveMethod.Finish)
                {
                    if (Entity.Amount > 0 && Entity.CollectionType != Enumerator.emCollectionType.NoNeedPay)
                    {
                        BankVoucherNoIn<ICollection>(Entity, parser);
                    }
                }
                #endregion
                #region 序列号
                var serial = new SerialNumberManager();
                var serialResult = serial.GetDocSerialNumber(Entity.ObjectType, parser);
                if (serialResult.RecordCount == 1 && Entity.UIStatus == Enumerator.emUIStatus.New)
                {
                    Entity.DocNum = serialResult.data.ToString();
                    var saveSerial = serial.SaveDocSerialNumber(parser, Entity.ObjectType, Entity.DocNum);
                }
                #endregion
                if (Entity.FinalState == Enumerator.emFinalState.Finish) {
                    Entity.OpenReiAmount = Entity.Amount - Entity.AmountVat;//支出去 要扣掉税额
                    if (Entity.CollectionLines.Count() > 0)//收预付款
                    {
                        Entity.OpenReiAmount = 0;
                    }
                }
                var result = parser.Save(Entity);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                if (Entity.BaseEntry != "-999" && Entity.BaseType == "CollectionRequest")
                {
                    //#region write back request order
                    //var cri = new Criteria();
                    //var con = cri.Conditions.New();
                    //con.FieldName = "DocEntry";
                    //con.ConditionType = emConditionType.FieldValue;
                    //con.Operation = emOperateSymbol.EQUAL;
                    //con.ConditionValue = Entity.BaseEntry;
                    //con.Relationship = Relationship.AND;
                    //var searResult = parser.Search<ICollectionRequest>(cri);
                    //if (searResult.ResultFlag == false) throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);
                    //#endregion
                    //var requestEntity = searResult.BusinessObjects.FirstOrDefault();
                    //if (requestEntity == null) throw new Exception("申请单据不存在，请检查");
                    //#region 作废
                    //if (method == emSaveMethod.Canceled)
                    //{
                    //    requestEntity.FinalState = Enumerator.emFinalState.Delete;
                    //    requestEntity.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    //}
                    //#endregion
                    //#region 完结(处理业务请求单据)
                    //if (method == emSaveMethod.Finish)
                    //{
                    //    requestEntity.Attachments = Entity.Attachments;
                    //    requestEntity.FinalState = Enumerator.emFinalState.Finish;
                    //    requestEntity.PayDate = Entity.PayDate;
                    //    var secResult = parser.Save<ICollectionRequest>(requestEntity);
                    //    if (secResult.ResultFlag == false) { throw new Exception("错误:" + secResult.ResultMessage); }
                    //}
                    //#endregion
                }
                #region 完结
                if (method == emSaveMethod.Finish)
                {
                    Entity.OpenReiAmount = Entity.Amount - Entity.AmountVat;//支出去 要扣掉税额
                    #region 重新计算收款开票剩余未清
                    foreach (var item in Entity.CollectionSources)
                    {
                        #region 收款开票单回写
                        var cril = new Criteria();
                        var conl = cril.Conditions.New();
                        conl.FieldName = "DocEntry";
                        conl.Operation = emOperateSymbol.EQUAL;
                        conl.ConditionValue = item.BaseEntry;
                        conl.Relationship = Relationship.AND;
                        var searResultl = parser.Search<IReceiptInvoice>(cril);
                        if (searResultl.ResultFlag == false) throw new Exception("查询业务对象时错误：" + searResultl.ResultMessage);
                        var receiptInvoiceEntity = searResultl.BusinessObjects.FirstOrDefault();
                        if (receiptInvoiceEntity == null) throw new Exception("申请单据不存在，请检查");

                        receiptInvoiceEntity.OpenAmount -= item.Amount;
                        if (receiptInvoiceEntity.OpenAmount < 0)
                        {
                            throw new Exception("本次收款金额大于未开票金额，请检查");
                        }
                        if (receiptInvoiceEntity.OpenAmount == 0)
                        {
                            receiptInvoiceEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                            receiptInvoiceEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        }
                        var _retSaveBorrow = parser.Save<IReceiptInvoice>(receiptInvoiceEntity);
                        if (_retSaveBorrow.ResultFlag == false) throw new Exception("错误:" + _retSaveBorrow.ResultMessage);
                        #endregion
                    }
                    #endregion
                    #region 有冲预付款，重新计算预付款剩余情况
                    if (Entity.IsHasPrepayLine == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.CollectionLines)
                        {
                            #region 预付款回写
                            var pepreEntity = GetPePrePaymentInfo(item.BaseEntry, parser);
                            pepreEntity.OpenCollAmount -= item.Amount;
                            if (pepreEntity.OpenCollAmount < 0)
                            {
                                throw new Exception("本次还款金额大于未还金额，请检查");
                            }
                            if (pepreEntity.OpenCollAmount == 0)
                            {
                                pepreEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                pepreEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                pepreEntity.WriteOffStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;//核销金额等于0.核销状态变为已清
                            }
                            var _retSavePePrePayment = parser.Save<IPePrePayment>(pepreEntity);
                            if (_retSavePePrePayment.ResultFlag == false) throw new Exception("错误:" + _retSavePePrePayment.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
                    #region 有冲预收款，重新计算预收款剩余情况
                    if (Entity.IsRepaymentReceive == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.CollectionAdvanceReceiveLines)
                        {
                            #region 预收款回写
                            var advEntity = GetAdvanceReceiveInfo(item.BaseEntry, parser);
                            advEntity.OpenAmount -= item.Amount;
                            if (advEntity.OpenAmount < 0)
                            {
                                throw new Exception("本次冲销金额大于未清金额，请检查");
                            }
                            if (advEntity.OpenAmount == 0)
                            {
                                advEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                advEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            }
                            var _retSaveAdvanceReceive = parser.Save<IAdvanceReceive>(advEntity);
                            if (_retSaveAdvanceReceive.ResultFlag == false) throw new Exception("错误:" + _retSaveAdvanceReceive.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
                    #region 使用备用金
                    if (Entity.CollectionType == null) throw new Exception("请选择哪个账户收款");
                    if (Entity.CollectionType == Enumerator.emCollectionType.OtherCash)
                    {
                        PettyCashIn(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser, Entity.Remarks);
                    }
                    #endregion
                }
                #endregion
                #region 作废
                if (method == emSaveMethod.Canceled)
                {
                    #region 有冲预收款，重新计算预收款剩余情况
                    if (Entity.IsRepaymentReceive == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.CollectionAdvanceReceiveLines)
                        {
                            #region 预收款回写
                            var advEntity = GetAdvanceReceiveInfo(item.BaseEntry, parser);
                            advEntity.OpenAmount += item.Amount;
                            var _retSaveAdvanceReceive = parser.Save<IAdvanceReceive>(advEntity);
                            if (_retSaveAdvanceReceive.ResultFlag == false) throw new Exception("错误:" + _retSaveAdvanceReceive.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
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
                data = Entity
            };
        }

        /// <summary>
        /// 为了尽可能的不改他原来代码
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <returns></returns>
        public WebApiResponse Save(Collection Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                #region 序列号
                var serial = new SerialNumberManager();
                var serialResult = serial.GetDocSerialNumber(Entity.ObjectType, parser);
                if (serialResult.RecordCount == 1 && Entity.UIStatus == Enumerator.emUIStatus.New)
                {
                    Entity.DocNum = serialResult.data.ToString();
                    var saveSerial = serial.SaveDocSerialNumber(parser, Entity.ObjectType, Entity.DocNum);
                }
                #endregion

                SaveInApprove(parser, Entity, currentUserId);

            }
            catch (Exception ex)
            {
                ;
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = ex.Message
                };
            }
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = Entity
            };
        }
    }
}
