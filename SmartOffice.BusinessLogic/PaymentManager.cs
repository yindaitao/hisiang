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


namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 付款单
    /// </summary>
    public class PaymentManager : DocumentData<Payment>
    {

        /// <summary>
        /// 公司内部自动生成收款单
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="parser"></param>
        /// <returns></returns>
        public WebApiResponse AutoReceipt(Payment Entity, int currentUserId, BusinessObjectParser parser)
        {
            if (String.IsNullOrEmpty(Entity.BPCode))
            {
                return new WebApiResponse
                {
                    RecordCount = 0,
                    data = "收款公司为空"
                };
            }
            var cria = new Criteria();
            var con = cria.Conditions.New();
            con.FieldName = "BPCode";
            con.ConditionType = emConditionType.FieldValue;
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Entity.BPCode;
            con.Relationship = Relationship.AND;
            var searResult1 = parser.Search<IBusinessPartner>(cria);
            var searResult1B = searResult1.BusinessObjects.First();

            var criB = new Criteria();
            var conl = criB.Conditions.New();
            con.FieldName = "ACCode";
            con.ConditionType = emConditionType.FieldValue;
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Entity.InvCompanyId;
            con.Relationship = Relationship.AND;
            var searResult2 = parser.Search<IAccountingCompany>(cria);
            var searResult1A = searResult2.BusinessObjects.First();
            //内部
            if (searResult1B.BPType == Enumerator.emBPType.BranchOffice)
            {
                var collection = new Collection();
                #region 序列号
                var serial = new SerialNumberManager();
                var serialResult = serial.GetDocSerialNumber(collection.ObjectType, parser);
                if (serialResult.RecordCount == 1)
                {
                    collection.DocNum = serialResult.data.ToString();
                    var saveSerial = serial.SaveDocSerialNumber(parser, collection.ObjectType, collection.DocNum);
                }
                #endregion
                collection.CompanyId = Entity.CompanyId;
                collection.BaseEntry = Entity.DocEntry.ToString();
                collection.BaseType = Entity.ObjectType;
                collection.CreateDate = Convert.ToDateTime(Entity.UpdateDate);
                collection.CreatorId = Convert.ToInt32(Entity.UpdatorId);
                collection.DocDate = Entity.DocDate;
                collection.BPCode = searResult1A.BPCode;//付款公司
                collection.BPName = searResult1A.BPName;
                collection.AccountCode = Entity.AccountCode;
                collection.AccountName = Entity.AccountName;
                collection.Bank = Entity.Bank;
                collection.Currency = Entity.Currency;
                collection.CostTypeCode = Entity.CostTypeCode;
                collection.CostTypeName = Entity.CostTypeName;
                collection.CostTypeType = Entity.CostTypeType;
                collection.ContractEntry = Entity.ContractEntry;
                collection.ContractCode = Entity.ContractCode;
                collection.ContractName = Entity.ContractName;
                collection.ContractTerm = Entity.ContractTerm;
                collection.PayType = Entity.PayType;
                collection.Amount = Entity.Amount;
                //业务伙伴中标记了该业务伙伴的记账公司，所以直接获取业务伙伴的记账公司
                collection.InvCompanyId = searResult1B.InvCompanyId;//记账公司
                collection.InvCompanyName = searResult1B.InvCompanyName;
                //部门
                collection.InvOrganizationCode = Entity.InvOrganizationCode;
                collection.InvOrganizationName = Entity.InvOrganizationName;
                collection.Attachments = Entity.Attachments;
                //生成的收款单获取对应付款单的备注
                collection.Remarks = Entity.Remarks;
                collection.OtherTip = Entity.OtherTip;
                #region 如果付款单主表填写了发票信息，生成的收款单  默认勾选是否记销项税，发票信息直接带出
                if (Entity.Invoice == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    collection.Invoice = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    collection.VatCode = Entity.VatCode;
                    collection.VatName = Entity.VatName;
                    collection.VatRate = Entity.VatRate;
                    collection.InvoiceDate = Entity.InvoiceDate;
                    collection.InvoiceNo = Entity.InvoiceNo;
                    collection.InvoiceQty = Entity.InvoiceQty;
                    collection.AmountVat = Math.Round((decimal)(collection.Amount - collection.Amount / (1 + Entity.VatRate)),2);
                }
                #endregion

                var cm = new CollectionManager();
                return cm.Save(collection, currentUserId, parser);
            }
            return new WebApiResponse
            {
                RecordCount = 1,
                data = null
            };
        }

        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Payment Entity, int currentUserId, emSaveMethod method)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                #region 重新获取凭证号，并做更新
                if (method == emSaveMethod.Finish)
                {
                    if (Entity.Amount > 0 && Entity.PaymentType != Enumerator.emPaymentType.NoNeedPay)
                    {
                        BankVoucherNoOut<IPayment>(Entity, parser);
                    }
                }
                #endregion
                var result = parser.Save(Entity);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                #region write back request order
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.ConditionType = emConditionType.FieldValue;
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Entity.BaseEntry;
                con.Relationship = Relationship.AND;
                var searResult = parser.Search<IPaymentRequest>(cri);
                if (searResult.ResultFlag == false) throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);
                #endregion
                var requestEntity = searResult.BusinessObjects.FirstOrDefault();
                if (requestEntity == null) throw new Exception("申请单据不存在，请检查");
                #region 作废
                if (method == emSaveMethod.Canceled)
                {
                    requestEntity.FinalState = Enumerator.emFinalState.Delete;
                    requestEntity.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                }
                #endregion
                #region 完结
                if (method == emSaveMethod.Finish)
                {
                    requestEntity.Attachments = Entity.Attachments;
                    requestEntity.FinalState = Enumerator.emFinalState.Finish;
                    requestEntity.PayDate = Entity.PayDate;
                    var secResult = parser.Save<IPaymentRequest>(requestEntity);
                    if (secResult.ResultFlag == false) { throw new Exception("错误:" + secResult.ResultMessage); }

                    #region 使用备用金
                    if (Entity.PaymentType == null) throw new Exception("请选择从哪个账户支付");
                    if (Entity.PaymentType == Enumerator.emPaymentType.OtherCash)
                    {
                        PettyCashOut(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser
                                                            , (decimal)(Entity.Commiession == null?0: Entity.Commiession)
                                                            , Entity.Remarks);
                    }
                    #endregion


                    #region 有冲销应付款，重新计算应付余额情况
                    if (Entity.IsRepaymentAccountsPayable == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.PaymentAccountsPayableLines)
                        {
                            #region 应付款单回写
                            var accEntity = GetAccountsPayableInfo(item.BaseEntry, parser);
                            accEntity.OpenAmount -= item.Amount;
                            if (accEntity.OpenAmount < 0)
                            {
                                throw new Exception("本次冲销金额大于未清余额，请检查");
                            }
                            if (accEntity.OpenAmount == 0)
                            {
                                accEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                accEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            }
                            var _retSaveAcc = parser.Save<IAccountsPayable>(accEntity);
                            if (_retSaveAcc.ResultFlag == false) throw new Exception("错误:" + _retSaveAcc.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
                    //如果记账公司和收款公司属于内部公司，收款公司无需再申请收款，直接自动生成收款单
                    var receResult = AutoReceipt(Entity, currentUserId, parser);
                    if (receResult.RecordCount < 0) throw new Exception(receResult.data.ToString());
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
        /// 保存发票信息
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveInvoice(Payment entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var invDic = new List<string>();
                foreach (var inv in entity.InvoiceNo.Split(','))
                {
                    var cripr = new Criteria();
                    var conpr = cripr.Conditions.New();
                    conpr.FieldName = "InvoiceNo";
                    conpr.Operation = emOperateSymbol.CONTAIN;
                    conpr.ConditionValue = inv;
                    var resultSearchPR = parser.Search<IPayment>(cripr);
                    if (resultSearchPR.ResultFlag == false) throw new Exception(resultSearchPR.ResultMessage);
                    var pr = resultSearchPR.BusinessObjects.FirstOrDefault();
                    if (pr != null)
                    {
                        throw new Exception($"此发票已在系统中存在，不允许重复使用。发票号码为【{inv}】");
                    }
                }
                parser.BeginTransaction();
                var secResult = parser.Save<IPayment>(entity);
                if (secResult.ResultFlag == false) throw new Exception("错误:" + secResult.ResultMessage);

                #region 发票信息回写到报销申请单
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.BaseEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "ObjType";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.BaseType;
                var resultSearch = parser.Search<IPaymentRequest>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                var paymentRequest = resultSearch.BusinessObjects.FirstOrDefault();
                if (paymentRequest != null)
                {
                    paymentRequest.VatCode = entity.VatCode;
                    paymentRequest.VatName = entity.VatName;
                    paymentRequest.VatRate = (decimal)entity.VatRate;
                    paymentRequest.InvoiceDate = entity.InvoiceDate;
                    paymentRequest.InvoiceNo = entity.InvoiceNo;
                    paymentRequest.IsWaitInvoice = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    var resultSave = parser.Save<IPaymentRequest>(paymentRequest);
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

    }
}
