using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using Newtonsoft.Json;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{

    public class BacklogManager : MasterData<Backlog>
    {
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            //把JSON字符串转换成报表参数
            var Parameter = JsonConvert.DeserializeObject<UICondition>(request.Parameter.ToString());

            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var con = cri.Conditions.New();
            con.FieldName = "CreatorId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = currentUserId;
            con.Relationship = Relationship.AND;

            var response = Search(cri);
            return response;
        }
    }

}
