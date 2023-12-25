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
using MagicBox.Log;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 预收款单
    /// </summary>
    public class AdvanceReceiveManager : DocumentData<AdvanceReceive>
    {

        /// <summary>
        /// 获取当前用户未清的数据
        /// </summary>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetAdvanceReceiveList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return GetRecordsForCompany(cri, currentUserId);
        }

        /// <summary>
        /// 获取当前记账公司和收款公司相同的未清的预付款余额
        /// </summary>
        /// <param name="invCompany"></param>
        /// <returns></returns>
        public WebApiResponse GetReceiveBalance(String invCompany)
        {
            var sql = $@"EXEC GetReceiveBalance '{invCompany.ToString()}'";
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
        public WebApiResponse GetOpenReceiveList(WebApiRequest request, int currentUserId)
        {
            //var parser = new BusinessObjectParser();
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri.Conditions.Count > 0)
            {
                var conlast = cri.Conditions.LastOrDefault();
                if (conlast.Relationship == null)
                {
                    conlast.Relationship = Relationship.AND;
                }
            }
            var con = cri.Conditions.New();
            con.FieldName = "Canceled";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "N";
            con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "OpenAmount";
            con.Operation = emOperateSymbol.GRATER_THAN;
            con.ConditionValue = 0;
            con.Relationship = Relationship.AND;

            return Search(cri);

        }


        /// <summary>
        /// 作废、完结操作
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <param name="method">多态标志：1、作废    2、完结</param>
        /// <returns></returns>
        public WebApiResponse Save(AdvanceReceive Entity, int currentUserId, emSaveMethod method)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                #region 重新获取凭证号，并做更新
                if (method == emSaveMethod.Finish)
                {
                    if (Entity.Amount > 0 && Entity.AdvanceReceiveType != Enumerator.emCollectionType.NoNeedPay)
                    {
                        BankVoucherNoIn<IAdvanceReceive>(Entity, parser);
                    }
                }
                #endregion
                #region 序列号
                //var serial = new SerialNumberManager();
                //var serialResult = serial.GetDocSerialNumber(Entity.ObjectType, parser);
                //if (serialResult.RecordCount == 1 && Entity.UIStatus == Enumerator.emUIStatus.New)
                //{
                //    Entity.DocNum = serialResult.data.ToString();
                //    var saveSerial = serial.SaveDocSerialNumber(parser, Entity.ObjectType, Entity.DocNum);
                //}
                #endregion
                
                var result = parser.Save(Entity);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                
                #region 完结
                if (method == emSaveMethod.Finish)
                {
                    Entity.OpenAmount = Entity.Amount - Entity.AmountVat;//支出去 要扣掉税额
                    var resultSave = parser.Save(Entity);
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
