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
    /// 还款单
    /// </summary>
    public class RepaymentManager : DocumentData<Repayment>
    {
        /// <summary>
        /// 请求列表
        /// 获取当前用户获取数据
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
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="flag">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Repayment Entity, int currentUserId, int flag)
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
                    var searResult = parser.Search<IRepaymentRequest>(cri);
                    if (!searResult.ResultFlag)
                    {
                        throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);
                    }
                    var _Entity = searResult.BusinessObjects.FirstOrDefault();
                    if (flag == 1)
                    {
                        (_Entity as RepaymentRequest).FinalState = Enumerator.emFinalState.Delete;
                        (_Entity as RepaymentRequest).Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    }
                    if (flag == 2)
                    {
                        (_Entity as RepaymentRequest).FinalState = Enumerator.emFinalState.Finish;
                        (_Entity as RepaymentRequest).Imgs = Entity.Imgs;//财务收款收据
                        (_Entity as RepaymentRequest).ImgName = Entity.ImgName;//财务收款收据
                        #region 重新计算借款剩余情况
                        if (_Entity.RepaymentRequestLines.Count() > 0)
                        {
                            foreach (var item in _Entity.RepaymentRequestLines)
                            {
                                #region 借款申请回写
                                var _entityBorrowRequest = MagicBox.BusinessLogic.Common.GetBorrowRequest(item.BorrowRequestDocEntry, parser);
                                if (_entityBorrowRequest == null) { throw new Exception("查询借款对象为Null"); }
                                if (String.IsNullOrEmpty(_entityBorrowRequest.OpenAmount.ToString()))
                                {
                                    _entityBorrowRequest.OpenAmount = Convert.ToDecimal("0");
                                }
                                if (String.IsNullOrEmpty(_entityBorrowRequest.CloseAmount.ToString()))
                                {
                                    _entityBorrowRequest.CloseAmount = Convert.ToDecimal("0");
                                }
                                _entityBorrowRequest.CloseAmount = Convert.ToDecimal(_entityBorrowRequest.CloseAmount) + Convert.ToDecimal(item.Amount);//已清金额
                                _entityBorrowRequest.OpenAmount = Convert.ToDecimal(_entityBorrowRequest.Amount) - Convert.ToDecimal(_entityBorrowRequest.CloseAmount);//未清金额
                                if (_entityBorrowRequest.OpenAmount <= 0)
                                {
                                    //还款完成
                                    _entityBorrowRequest.isBack = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    _entityBorrowRequest.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                    _entityBorrowRequest.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    _entityBorrowRequest.ItemStatus = Enumerator.emItemStatus.Close;
                                }
                                var _retSaveBorrowRequest = parser.Save<IBorrowRequest>(_entityBorrowRequest);
                                if (!_retSaveBorrowRequest.ResultFlag) { throw new Exception("错误:" + _retSaveBorrowRequest.ResultMessage); }
                                #endregion
                                #region 借款单回写
                                var _entityBorrow = MagicBox.BusinessLogic.Common.GetBorrowInfo(item.BorrowRequestDocEntry, parser);
                                if (_entityBorrow == null) { throw new Exception("查询借款对象为Null"); }
                                if (String.IsNullOrEmpty(_entityBorrow.OpenAmount.ToString()))
                                {
                                    _entityBorrow.OpenAmount = Convert.ToDecimal("0");
                                }
                                if (String.IsNullOrEmpty(_entityBorrow.CloseAmount.ToString()))
                                {
                                    _entityBorrow.CloseAmount = Convert.ToDecimal("0");
                                }
                                _entityBorrow.CloseAmount = Convert.ToDecimal(_entityBorrow.CloseAmount) + Convert.ToDecimal(item.Amount);//已清金额
                                _entityBorrow.OpenAmount = Convert.ToDecimal(_entityBorrow.Amount) - Convert.ToDecimal(_entityBorrow.CloseAmount);//未清金额
                                if (_entityBorrow.OpenAmount <= 0)
                                {
                                    //还款完成
                                    _entityBorrow.isBack = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    _entityBorrow.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                    _entityBorrow.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    _entityBorrow.ItemStatus = Enumerator.emItemStatus.Close;
                                }
                                var _retSaveBorrow = parser.Save<IBorrow>(_entityBorrow);
                                if (!_retSaveBorrowRequest.ResultFlag) { throw new Exception("错误:" + _retSaveBorrowRequest.ResultMessage); }
                                #endregion
                            }
                        }
                        #endregion
                    }
                    var secResult = parser.Save<IRepaymentRequest>(_Entity);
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
