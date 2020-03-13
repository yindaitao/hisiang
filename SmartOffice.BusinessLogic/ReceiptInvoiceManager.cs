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
    /// 收款开票财务单据
    /// </summary>
    public class ReceiptInvoiceManager : DocumentData<ReceiptInvoice>
    {


        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(ReceiptInvoice Entity, int currentUserId, emSaveMethod method)
        {
            var parser = new BusinessObjectParser();
            parser.BeginTransaction();
            try
            {
                #region 重新获取凭证号，并做更新
                if (method == emSaveMethod.Finish)
                {
                    if (Entity.Amount > 0 && Entity.PaymentType != Enumerator.emPaymentType.NoNeedPay)
                    {
                        BankVoucherNoOut<IReceiptInvoice>(Entity, parser);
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
                var searResult = parser.Search<IReceiptInvoiceRequest>(cri);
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
                    requestEntity.InvDate = Entity.InvDate;
                    #region 使用备用金
                    if (Entity.PaymentType == Enumerator.emPaymentType.OtherCash)
                    {
                        PettyCashOut(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser, Entity.Commiession, Entity.Remarks);
                    }
                    #endregion
                    #region 有冲销借款，重新计算借款剩余情况
                    if (Entity.IsRepaymentBorrow == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.ReceiptInvoiceRepaymentLines)
                        {
                            #region 借款单回写
                            var borrowEntity = GetBorrowInfo(item.BaseEntry, parser);
                            borrowEntity.OpenAmount -= item.Amount;
                            if (borrowEntity.OpenAmount < 0)
                            {
                                throw new Exception("本次还款金额大于未还金额，请检查");
                            }
                            if (borrowEntity.OpenAmount == 0)
                            {
                                borrowEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                borrowEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            }
                            var _retSaveBorrow = parser.Save<IBorrow>(borrowEntity);
                            if (_retSaveBorrow.ResultFlag == false) throw new Exception("错误:" + _retSaveBorrow.ResultMessage);
                            #endregion
                        }
                    }
                    #endregion
                    //如果记账公司和收款公司属于内部公司，收款公司无需再申请收款，直接自动生成收款单
                    var receResult = AutoReceipt(Entity, currentUserId, parser);
                    if (receResult.RecordCount < 0) throw new Exception(receResult.data.ToString());

                }
                #endregion
                var secResult = parser.Save<IReceiptInvoiceRequest>(requestEntity);
                if (secResult.ResultFlag == false) { throw new Exception("错误:" + secResult.ResultMessage); }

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

    }
}
