using SmartOffice.Models;
using MagicBox.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Core;
using MagicBox.Common.WebApi;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 备用金明细
    /// </summary>
    public class PettyCashDetailsManager : DocumentData<PettyCashDetails>
    {
        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(PettyCashDetails entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                if (entity.Direction == Enumerator.emDirection.In)
                {
                    SmartOffice.Common.PettyCashIn(entity.PettyCashCode, entity.Amount, entity.ObjectType, entity.DocEntry.ToString(), currentUserId, parser, entity.Remarks);
                }
                else
                {
                    SmartOffice.Common.PettyCashOut(entity.PettyCashCode, entity.Amount, entity.ObjectType, entity.DocEntry.ToString(), currentUserId, parser, 0, entity.Remarks);
                }

                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw;
            }
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

    }
}
