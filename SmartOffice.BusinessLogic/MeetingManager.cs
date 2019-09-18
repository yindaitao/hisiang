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
    /// 会议管理
    /// </summary>
    public class MeetingManager : MasterData<IMeeting>
    {
        /// <summary>
        /// 按公司获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                var companyId = user.CompanyId;
                return GetRecords(request, companyId);
            }
            else
            {
                return GetRecords(request);
            }
        }

    }
}
