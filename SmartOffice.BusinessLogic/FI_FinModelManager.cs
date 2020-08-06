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
    /// 财务类型
    /// </summary>
    public class FI_FinModelManager : DocumentData<FI_FinModel>
    {
        public WebApiResponse Save(FI_FinModel Entity, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                WebApiResponse wr = base.Save(Entity, CurrentUserId);

                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Entity.DocEntry;
                con.Relationship = Relationship.AND;

                var result = parser.Search<V_FI_FinModel>(cri);
                if (!result.ResultFlag)
                {
                    throw new Exception("无此单据！");
                }
                wr.data = result.BusinessObjects.FirstOrDefault();

                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return wr;
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }
    }
}
