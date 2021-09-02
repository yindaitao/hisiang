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
            try
            {
                if (Entity.isFirstMoney == Enumerator.emInvoiceTP.Payment)
                {
                    Entity.OpenAmount -= Entity.Amount;
                }
                else if (Entity.isFirstMoney == Enumerator.emInvoiceTP.Ticket)
                {
                    Entity.OpenAmount = Entity.Amount;
                }
                var result = parser.Save(Entity);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                #region write back request order
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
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
                    requestEntity.InvoiceStatus = Enumerator.emInvoiceStatus.Canceled;
                    requestEntity.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                }
                #endregion
                #region 完结
                if (method == emSaveMethod.Finish)
                {
                    requestEntity.FinalState = Enumerator.emFinalState.Finish;
                    requestEntity.InvoiceStatus = Enumerator.emInvoiceStatus.Finished;
                    requestEntity.PayDate = Entity.PayDate;
                    #region 重新计算收款剩余未清
                    foreach (var item in Entity.ReceiptInvoiceSources)
                    {
                        #region 收款单回写
                        var cril = new Criteria();
                        var conl = cril.Conditions.New();
                        conl.FieldName = "DocEntry";
                        conl.Operation = emOperateSymbol.EQUAL;
                        conl.ConditionValue = item.BaseEntry;
                        conl.Relationship = Relationship.AND;
                        var searResultl = parser.Search<ICollection>(cril);
                        if (searResultl.ResultFlag == false) throw new Exception("查询业务对象时错误：" + searResultl.ResultMessage);
                        var collectionEntity = searResultl.BusinessObjects.FirstOrDefault();
                        if (collectionEntity == null) throw new Exception("申请单据不存在，请检查");

                        //collectionEntity.OpenAmount -= item.OpenAmount;
                        //if (collectionEntity.OpenAmount < 0)
                        //{
                        //    throw new Exception("本次开票金额大于收款未清金额，请检查");
                        //}
                        //if (collectionEntity.OpenAmount == 0)
                        //{
                        collectionEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                        collectionEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        //}
                        var _retSaveBorrow = parser.Save<ICollection>(collectionEntity);
                        if (_retSaveBorrow.ResultFlag == false) throw new Exception("错误:" + _retSaveBorrow.ResultMessage);
                        #endregion
                    }
                    #endregion

                }
                #endregion
                var secResult = parser.Save<IReceiptInvoiceRequest>(requestEntity);
                if (secResult.ResultFlag == false) { throw new Exception("错误:" + secResult.ResultMessage); }
            }
            catch (Exception ex)
            {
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
