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
using static SmartOffice.Common;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 借款单
    /// </summary>
    public class BorrowManager : DocumentData<Borrow>
    {

        /// <summary>
        /// 获取当前用户未清的借款余额
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetBorrowBalance(int currentUserId)
        {
            var sql = $@"EXEC GetBorrowBalance {currentUserId}";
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
        /// 获取当前用户未清的借款数据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetOpenBorrowList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            int Creator = 0;
            if (cri.Conditions.Count() != 0)
            {
                Creator = Convert.ToInt32(cri.Conditions[0].ConditionValue);
            }
            else {
                Creator = currentUserId;
            }
            cri = new Criteria();
            var con = cri.Conditions.New();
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
            con.FieldName = "IsPettyCash";
            con.Operation = emOperateSymbol.NOT_EQUAL;
            con.ConditionValue = "Y";
            con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "OpenAmount";
            con.Operation = emOperateSymbol.GRATER_THAN;
            con.ConditionValue = 0;
            con.Relationship = Relationship.AND;

            //con = cri.Conditions.New();
            //con.FieldName = "IsJE";
            //con.Operation = emOperateSymbol.EQUAL;
            //con.ConditionValue = "Y";
            //con.Relationship = Relationship.AND;

            return GetRecordsForCurrentUser(cri, Creator);
        }

        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Borrow Entity, int currentUserId, emSaveMethod method)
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
                        BankVoucherNoOut<IBorrow>(Entity, parser);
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
                var searResult = parser.Search<IBorrowRequest>(cri);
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
                    #region 备用金入账
                    if (Entity.IsPettyCash == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                    {
                        PettyCashIn(Entity.PettyCashCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser);
                    }
                    #endregion
                    #region 使用备用金
                    if (Entity.PaymentType.HasValue && Entity.PaymentType != Enumerator.emPaymentType.Company)
                    {
                        PettyCashOut(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser, Entity.Commiession);
                    }
                    #endregion
                }
                #endregion
                var secResult = parser.Save<IBorrowRequest>(requestEntity);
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
