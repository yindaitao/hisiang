using MagicBox.Core;
using MagicBox.Common.WebApi;
using System;
using System.Collections.Generic;
using SmartOffice.Models;
using System.Linq;

namespace MagicBox.BusinessLogic
{
    public class InitializeManager : MasterData<IInitialize>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<Initialize> EntityList, int currentUserId)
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

        /// <summary>
        /// 获取指定的初始化值
        /// </summary>
        /// <param name="CompanyId"></param>
        /// <param name="key"></param>
        /// <param name="Parser"></param>
        /// <returns></returns>
        public static string GetInitKeyValue(string CompanyId, string key, BusinessObjectParser Parser = null)
        {
            try
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "InitKey";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = key;// "InitPwd";
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = CompanyId;
                if (Parser == null) Parser = new BusinessObjectParser();
                var result = Parser.Search<IInitialize>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                var init = result.BusinessObjects.FirstOrDefault();
                return init.InitValue;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }

}
