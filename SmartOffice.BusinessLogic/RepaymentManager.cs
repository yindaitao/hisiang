using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static MagicBox.BusinessLogic.Common;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 还款单
    /// </summary>
    public class RepaymentManager : DocumentData<Repayment>
    {

        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Repayment entity, int currentUserId, emSaveMethod method)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                var result = parser.Save(entity);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.ConditionType = emConditionType.FieldValue;
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.BaseEntry;
                con.Relationship = Relationship.AND;
                var searResult = parser.Search<IRepaymentRequest>(cri);
                if (searResult.ResultFlag == false) throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);

                var request = searResult.BusinessObjects.FirstOrDefault();
                if (request == null) throw new Exception("申请单据不存在，请检查");
                if (method == emSaveMethod.Canceled)
                {
                    (request as RepaymentRequest).FinalState = Enumerator.emFinalState.Delete;
                    (request as RepaymentRequest).Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                }
                if (method == emSaveMethod.Finish)
                {
                    (request as RepaymentRequest).FinalState = Enumerator.emFinalState.Finish;
                    #region 重新计算借款剩余情况
                    foreach (var item in request.RepaymentRequestLines)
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
                    #endregion

                    #region 备用金入账
                    if (entity.PaymentType != Enumerator.emPaymentType.Company)
                    {
                        PettyCashIn(entity.BankCode, entity.Amount, entity.ObjectType, entity.DocEntry.ToString(),currentUserId, parser);
                    }
                    #endregion
                }
                var secResult = parser.Save<IRepaymentRequest>(request);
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
                data = entity
            };
        }

    }
}
