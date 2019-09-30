using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 报销单
    /// </summary>
    public class ReimbursementManager : DocumentData<Reimbursement>
    {
        /// <summary>
        /// 请求列表
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var con = cri.Conditions.New();
            con.FieldName = "CreatorId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = currentUserId;
            con.Relationship = Relationship.AND;
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 获取当前用户未清的报销金额
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetReimburementBalance(int currentUserId)
        {
            var sql = $@"Select SUM(ISNULL(T0.Amount,0)) Amount
                                    From Reimbursement T0
	                                    INNER JOIN ReimbursementRequest T1 On T0.BaseType = T1.ObjType And T0.BaseEntry = T1.DocEntry
                                    where T0.Canceled = 'N' And T0.Closed='N' And T0.DocStatus = 'O'
	                                    And T1.CreatorId = {currentUserId}";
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
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="flag">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Reimbursement Entity, int currentUserId, int flag)
        {
            var parser = new BusinessObjectParser();
            parser.BeginTransaction();
            try
            {
                var result = parser.Save(Entity);
                if (result.ResultFlag)
                {
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.ConditionType = emConditionType.FieldValue;
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = Entity.BaseEntry;
                    con.Relationship = Relationship.AND;
                    var searResult = parser.Search<IReimbursementRequest>(cri);
                    if (!searResult.ResultFlag)
                    {
                        throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);
                    }
                    var _Entity = searResult.BusinessObjects.FirstOrDefault();
                    if (flag == 1)
                    {
                        (_Entity as ReimbursementRequest).FinalState = Enumerator.emFinalState.Delete;
                        (_Entity as ReimbursementRequest).Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    }
                    if (flag == 2)
                    {
                        (_Entity as ReimbursementRequest).FinalState = Enumerator.emFinalState.Finish;
                        #region 有冲销借款，重新计算借款剩余情况
                        if (_Entity.IsRepaymentBorrow == Enumerator.emIsRepaymentBorrow.Yes)
                        {
                            foreach (var item in _Entity.ReimbursementRequestRepaymentLines)
                            {
                                #region 借款单回写
                                var _entityBorrow = MagicBox.BusinessLogic.Common.GetBorrowInfo(item.BorrowRequestDocEntry, parser);
                                if (_entityBorrow == null) { throw new Exception("查询借款对象为Null"); }
                                if (String.IsNullOrEmpty(_entityBorrow.OpenAmount.ToString()))
                                {
                                    _entityBorrow.OpenAmount = Convert.ToDecimal("0");
                                }
                                //if (String.IsNullOrEmpty(_entityBorrow.CloseAmount.ToString()))
                                //{
                                //    _entityBorrow.CloseAmount = Convert.ToDecimal("0");
                                //}
                                //_entityBorrow.CloseAmount = Convert.ToDecimal(_entityBorrow.CloseAmount) + Convert.ToDecimal(item.Amount);//已清金额
                                _entityBorrow.OpenAmount = Convert.ToDecimal(_entityBorrow.Amount) - Convert.ToDecimal(_entityBorrow.OpenAmount);//未清金额
                                if (_entityBorrow.OpenAmount <= 0)
                                {
                                    //还款完成
                                    //_entityBorrow.isBack = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    _entityBorrow.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                    _entityBorrow.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    //_entityBorrow.ItemStatus = Enumerator.emItemStatus.Close;
                                }
                                var _retSaveBorrow = parser.Save<IBorrow>(_entityBorrow);
                                if (!_retSaveBorrow.ResultFlag) { throw new Exception("错误:" + _retSaveBorrow.ResultMessage); }
                                #endregion
                            }
                        }
                        #endregion
                    }
                    var secResult = parser.Save<IReimbursementRequest>(_Entity);
                    if (!secResult.ResultFlag) { throw new Exception("错误:" + secResult.ResultMessage); }
                }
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
