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
    /// 银行信息
    /// </summary>
    public class BankManager : MasterData<IBank>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<Bank> EntityList, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var companyId = UserManager.GetUser(currentUserId, parser).CompanyId;
                parser.BeginTransaction();
                foreach (var entity in EntityList)
                {
                    entity.CompanyId = companyId;
                    var result = Save(entity, currentUserId, parser);
                    //判断是否备用金账户，如果是备用金账户，则添加到备用金管理里
                    if (entity.IsPettyCash == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                    {
                        var cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.FieldName = "PettyCashCode";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = entity.Code;
                        var resultPettyCash = parser.Search<IPettyCash>(cri);
                        if (resultPettyCash.ResultFlag == false) throw new Exception(resultPettyCash.ResultMessage);
                        var pettyCash = resultPettyCash.BusinessObjects.FirstOrDefault();
                        if (pettyCash == null)
                        {
                            pettyCash = new PettyCash();
                            pettyCash.CompanyId = entity.CompanyId;
                            pettyCash.PettyCashCode = entity.Code;
                            pettyCash.Balance = 0;
                            var resultSavePettyCash = parser.Save<IPettyCash>(pettyCash);
                            if (resultSavePettyCash.ResultFlag == false) throw new Exception(resultSavePettyCash.ResultMessage);
                        }
                    }
                    if (result.RecordCount <= 0) throw new Exception(result.data.ToString());
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = EntityList.Count,
                    data = EntityList
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }

        }
    }
}
