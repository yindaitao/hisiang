using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Log;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 业务伙伴
    /// </summary>
    public class EventManager : MasterData<Event>
    {
        public EventManager()
        {
            ApproveObjectEvent += EventManager_ApproveObjectEvent;
        }

        private void EventManager_ApproveObjectEvent(Event diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "Event";
                approveNote.BusinessObjectType = "EventViewModel";
                approveNote.BusienssObjectHtml = "Views/Event/Event.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }


        ///// <summary>
        ///// 获取账户信息
        ///// </summary>
        ///// <param name="request"></param>
        ///// <returns></returns>
        //public WebApiResponse GetEventAccounts(WebApiRequest request)
        //{
        //    var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
        //    if (cri.Conditions.Where(key => key.FieldName == "BPCode").Count() <= 0)
        //    {
        //        throw new Exception("请选择业务伙伴");
        //    }
        //    var parser = new BusinessObjectParser();
        //    var result = parser.Search<IEvent>(cri);
        //    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
        //    return new WebApiResponse
        //    {
        //        RecordCount = result.BusinessObjects.Count,
        //        data = result.BusinessObjects
        //    };
        //}


        

    }
}
