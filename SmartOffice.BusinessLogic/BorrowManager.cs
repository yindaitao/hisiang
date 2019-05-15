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
    /// 借款单
    /// </summary>
    public class BorrowManager : DocumentData<Borrow>
    {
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

        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="flag">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Borrow Entity, int currentUserId, int flag)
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
                    if (flag == 1)
                    {
                        (_Entity as BorrowRequest).FinalState = Enumerator.emFinalState.Delete;
                        (_Entity as BorrowRequest).Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    }
                    if (flag == 2)
                    {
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
    }
}
