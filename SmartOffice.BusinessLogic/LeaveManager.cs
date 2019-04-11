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
    /// 请假
    /// </summary>
    public class LeaveManager : MasterData<ILeave>
    {
        public WebApiResponse Save(Leave entity, object currentUserId)
        {
            throw new NotImplementedException();
        }
    }
}
