using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 工资构成
    /// </summary>
    public class SalaryBaseItemManager : MasterData<ISalaryBaseItem>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<SalaryBaseItem> EntityList, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var companyId = UserManager.GetUser(currentUserId, parser).CompanyId;
                //开启事务
                parser.BeginTransaction();
                foreach (var item in EntityList)
                {
                    if (item.UIStatus == Enumerator.emUIStatus.New)
                    {
                        var cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.FieldName = "CompanyId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = companyId;
                        con.Relationship = Relationship.AND;
                        con = cri.Conditions.New();
                        con.FieldName = "Name";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.Name;
                        var resultSearch = parser.Search<ISalaryBaseItem>(cri);
                        if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                        if (resultSearch.BusinessObjects.Count() >= 1) throw new Exception($"【{item.Name}】项目已在系统中存在，请检查并重新录入");
                    }
                    item.CompanyId = companyId;
                    var result = Save(item, currentUserId, parser);
                    if (result.RecordCount <= 0)
                    {
                        throw new Exception(result.data.ToString());
                    }
                }
                //结束事务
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
