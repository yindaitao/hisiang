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
using SmartOffice.BusinessLogic.Common;


namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 预付款单
    /// </summary>
    public class PePrePaymentManager : DocumentData<PePrePayment>
    {

        /// <summary>
        /// 获取当前记账公司和收款公司相同的未清的预付款余额
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        public WebApiResponse GetPrepayBalance(PePreobj entity, int currentUserId)
        {
            var sql = $@"EXEC GetPrepayBalance '{entity.InvCompanyId}','{entity.BPCode}','{currentUserId}'";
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
        /// 获取当前记账公司和收款公司相同的未清的预付款数据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetOpenPrepayList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            //cri = new Criteria();
            //var con = cri.Conditions.New();
            //con.FieldName = "Canceled";
            //con.Operation = emOperateSymbol.EQUAL;
            //con.ConditionValue = "N";
            //con.Relationship = Relationship.AND;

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
            var crii = cri.Conditions.LastOrDefault();
            if (crii != null) {
                crii.Relationship = Relationship.AND;
            }
            var con = cri.Conditions.New();
            con.FieldName = "OpenCollAmount";
            con.Operation = emOperateSymbol.GRATER_THAN;
            con.ConditionValue = 0;
            con.Relationship = Relationship.AND;

            //con = cri.Conditions.New();
            //con.FieldName = "IsJE";
            //con.Operation = emOperateSymbol.EQUAL;
            //con.ConditionValue = "Y";
            //con.Relationship = Relationship.AND;

            var response = Search(cri);
            return response;
            //return GetRecordsForCurrentUser(cri, currentUserId);
        }

        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(PePrePayment Entity, int currentUserId, emSaveMethod method)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                #region 重新获取凭证号，并做更新
                if (method == emSaveMethod.Finish)
                {
                    if (Entity.OpenAmount > 0)
                    {
                        BankVoucherNoOut<IPePrePayment>(Entity, parser);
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
                var searResult = parser.Search<IPePrePaymentRequest>(cri);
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
                    if (Entity.PaymentType == null) throw new Exception("请选择从哪个账户支付");
                    #region 使用备用金
                    if (Entity.PaymentType == Enumerator.emPaymentType.OtherCash)
                    {
                        PettyCashOut(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser, Entity.Commiession, Entity.Remarks);
                    }
                    #endregion
                    #region 有冲销应付款，重新计算应付余额情况
                    if (Entity.IsRepaymentAccountsPayable == Enumerator.emYesOrNo.Yes)
                    {
                        foreach (var item in Entity.PePrePaymentAccountsPayableLines)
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
                }
                #endregion
                var secResult = parser.Save<IPePrePaymentRequest>(requestEntity);
                if (secResult.ResultFlag == false) { throw new Exception("错误:" + secResult.ResultMessage); }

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

    }
}
