using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Data;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 借款单
    /// </summary>
    public class BorrowManager : DocumentData<Borrow>
    {

        /// <summary>
        /// 获取当前用户未清的借款
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetBorrowBalance(int currentUserId)
        {
            var sql = $@"Select SUM(ISNULL(T0.OpenAmount,0)) OpenAmount
                        From Borrow T0
	                        INNER JOIN BorrowRequest T1 On T0.BaseType = T1.ObjType And T0.BaseEntry = T1.DocEntry
                        where T0.Canceled = 'N'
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
        /// 获取冲销明细记录
        /// </summary>
        /// <param name="request">参数</param>
        /// <returns>WebApiResponse</returns>
        public WebApiResponse GetRepmentDetailRecords(WebApiRequest request)
        {
            var parser = new BusinessObjectParser();
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);

            var response = parser.Search<IRepaymentBorrowDetailLine>(cri);
            if (!response.ResultFlag) { throw new Exception("错误:" + response.ResultMessage); }
            return new WebApiResponse()
            {
                RecordCount = response.BusinessObjects.ToList().Count,
                data = response.BusinessObjects.ToList()
            };
        }

        public enum emBorrowMethod
        {
            Canceled,
            Finish
        }

        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="flag">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Borrow Entity, int currentUserId, emBorrowMethod flag)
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
                    var searResult = parser.Search<IBorrowRequest>(cri);
                    if (!searResult.ResultFlag)
                    {
                        throw new Exception("查询业务对象时错误：" + searResult.ResultMessage);
                    }
                    var _Entity = searResult.BusinessObjects.FirstOrDefault();
                    if (flag == emBorrowMethod.Canceled)
                    {
                        (_Entity as BorrowRequest).FinalState = Enumerator.emFinalState.Delete;
                        (_Entity as BorrowRequest).Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    }
                    if (flag == emBorrowMethod.Finish)
                    {
                        (_Entity as BorrowRequest).Attachments = _Entity.Attachments;
                        (_Entity as BorrowRequest).FinalState = Enumerator.emFinalState.Finish;
                    }
                    var secResult = parser.Save<IBorrowRequest>(_Entity);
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


        public WebApiResponse CanRepaymentBorrow(WebApiRequest request, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "CreatorId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = currentUserId;
                con.Relationship = Relationship.AND;

                con = cri.Conditions.New();
                con.FieldName = "Canceled";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "N";
                con.Relationship = Relationship.AND;

                con = cri.Conditions.New();
                con.FieldName = "Closed";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
                con.Relationship = Relationship.AND;

                con = cri.Conditions.New();
                con.FieldName = "DocStatus";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "C";
                con.Relationship = Relationship.AND;

                con = cri.Conditions.New();
                con.FieldName = "ApproveStatus";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "A";
                con.Relationship = Relationship.AND;

                con = cri.Conditions.New();
                con.FieldName = "FinalState";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "F";
                con.Relationship = Relationship.AND;

                con = cri.Conditions.New();
                con.FieldName = "ItemStatus";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "O";
                con.Relationship = Relationship.AND;

                var result = parser.Search<IBorrowRequest>(cri);
                if (!result.ResultFlag)
                {
                    throw new Exception("错误:" + result.ResultMessage);
                }
                var borrowReqList = result.BusinessObjects.ToList();//已完结、未还清的借款

                DataTable _IsBackingData = MagicBox.BusinessLogic.Common.GetDataByViewName("V_GET_ISBACKING", "CreatorId", currentUserId, "Int32");

                List<BorrowRequest> _canUseList = new List<BorrowRequest>();
                foreach (BorrowRequest item in borrowReqList)
                {
                    if (_IsBackingData == null || _IsBackingData.Rows.Count <= 0)
                    {
                        _canUseList.Add(item); continue;
                    }
                    else
                    {
                        var isbackinghave = _IsBackingData.AsEnumerable().Where(c => Convert.ToInt32(c.Field<string>("BorrowRequestDocEntry")) == item.DocEntry).ToList().Count > 0;
                        if (isbackinghave)
                        {
                            continue;
                        }
                        else
                        {
                            _canUseList.Add(item);
                        }
                    }
                }
                return new WebApiResponse()
                {
                    RecordCount = _canUseList.Count,
                    data = _canUseList
                };

            }
            catch (Exception exx)
            {
                throw new Exception("异常:" + exx.Message.ToString());
            }
        }
    }
}
