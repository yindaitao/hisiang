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
    /// 收款单
    /// </summary>
    public class CollectionManager : DocumentData<Collection>
    {
        /// <summary>
        /// 获取当前用户未清的数据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCollectionList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return GetRecordsForCompany(cri, currentUserId);
        }

        /// <summary>
        /// 获取当前记账公司和收款公司相同的未清的预付款余额
        /// </summary>
        /// <param name="invCompany"></param>
        /// <returns></returns>
        public WebApiResponse GetCollectBalance(String invCompany)
        {
            var sql = $@"EXEC GetCollectBalance '{invCompany.ToString()}'";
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
        /// 获取当前记账公司相同的未清的预付款数据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetOpenCollectList(WebApiRequest request, int currentUserId)
        {
            //var parser = new BusinessObjectParser();
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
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
            con.FieldName = "OpenAmount";
            con.Operation = emOperateSymbol.GRATER_THAN;
            con.ConditionValue = 0;
            con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "BaseEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "-999";
            con.Relationship = Relationship.AND;

            return Search(cri);

            //var results = parser.Search<Collection>(cri);
            //if (!results.ResultFlag)
            //{
            //    throw new Exception(results.ResultMessage);
            //}
            //var ct = parser.SearchCounter<Collection>(cri);

            //return new WebApiResponse
            //{
            //    data=results.BusinessObjects,
            //    RecordCount = ct
            //};
            //return GetRecordsForCurrentUser(cri, currentUserId);
        }


        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(Collection Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();

                #region 序列号
                var serial = new SerialNumberManager();
                var serialResult = serial.GetDocSerialNumber(Entity.ObjectType, parser);
                if (serialResult.RecordCount == 1)
                {
                    Entity.DocNum = serialResult.data.ToString();
                    var saveSerial = serial.SaveDocSerialNumber(parser, Entity.ObjectType, Entity.DocNum);
                }
                #endregion
                var invoiceAmount = Entity.CollectionSources.Sum(key => key.Amount);
                if (invoiceAmount > 0)
                {
                    Entity.IsOpneInvoice = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    Entity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                    Entity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                }
                if (invoiceAmount > 0 && invoiceAmount != Entity.Amount)
                {
                    throw new Exception("收款金额和开票金额不相等，请检查");
                }

                var result = parser.Save(Entity);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                #region 完结
                if (Entity.Closed == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && Entity.DocStatus == MagicBox.Core.Data.Enumerator.emDocStatus.Close)
                {
                    #region 重新计算收款开票剩余未清
                    foreach (var item in Entity.CollectionSources)
                    {
                        #region 收款开票单回写
                        var cril = new Criteria();
                        var conl = cril.Conditions.New();
                        conl.FieldName = "DocEntry";
                        conl.Operation = emOperateSymbol.EQUAL;
                        conl.ConditionValue = item.BaseEntry;
                        conl.Relationship = Relationship.AND;
                        var searResultl = parser.Search<IReceiptInvoice>(cril);
                        if (searResultl.ResultFlag == false) throw new Exception("查询业务对象时错误：" + searResultl.ResultMessage);
                        var receiptInvoiceEntity = searResultl.BusinessObjects.FirstOrDefault();
                        if (receiptInvoiceEntity == null) throw new Exception("申请单据不存在，请检查");

                        receiptInvoiceEntity.OpenAmount -= item.Amount;
                        if (receiptInvoiceEntity.OpenAmount < 0)
                        {
                            throw new Exception("本次收款金额大于未开票金额，请检查");
                        }
                        if (receiptInvoiceEntity.OpenAmount == 0)
                        {
                            receiptInvoiceEntity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                            receiptInvoiceEntity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        }
                        var _retSaveBorrow = parser.Save<IReceiptInvoice>(receiptInvoiceEntity);
                        if (_retSaveBorrow.ResultFlag == false) throw new Exception("错误:" + _retSaveBorrow.ResultMessage);
                        #endregion
                    }
                    #endregion
                    #region 使用备用金
                    if (Entity.CollectionType == null) throw new Exception("请选择哪个账户收款");
                    if (Entity.CollectionType == Enumerator.emCollectionType.OtherCash)
                    {
                        PettyCashIn(Entity.BankCode, Entity.Amount, Entity.ObjectType, Entity.DocEntry.ToString(), currentUserId, parser, Entity.Remarks);
                    }
                    #endregion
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
    }
}
