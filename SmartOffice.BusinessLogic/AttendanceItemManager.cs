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
    /// 考勤项目
    /// </summary>
    public class AttendanceItemManager : MasterData<IAttendanceItem>
    {
        public WebApiResponse Save(IList<AttendanceItem> EntityList, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                foreach (var entity in EntityList)
                {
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
    }
}
