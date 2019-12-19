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
    /// 排班
    /// </summary>
    public class ScheduleManager: DocumentData<Schedule>
    {
        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(Schedule entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            //var cri = new Criteria();
            //var con = cri.Conditions.New();
            //con.FieldName = "Activated";
            //con.Operation = emOperateSymbol.EQUAL;
            //con.ConditionValue = "Y";
            //var result = parser.Search<ISchedule>(cri);
            //if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            //var endTime = entity.EndValidDate;
            //var time2 = new Date(endTime);
            //time2 = time2.getTime();
            //var startTime = entity.StartValidDate;
            //var time1 = new Date(startTime);
            //time1 = time1.getTime();
            //foreach (var item in result.BusinessObjects)
            //{
            //    if (item.ScheduleCode != entity.ScheduleCode)
            //    {
            //        var endTimeB = item.EndValidDate;
            //        endTimeB = endTimeB.replace(/ -/ g, '/');
            //        var time4 = new Date(endTimeB);
            //        time4 = time4.getTime();
            //        var startTimeB = item.StartValidDate;
            //        startTimeB = startTimeB.replace(/ -/ g, '/');
            //        var time3 = new Date(startTimeB);
            //        time3 = time3.getTime();
            //        if (time1 < time3)
            //        {
            //            if (time2 >= time3)
            //            {
            //                throw new Exception("该排班的时间与已有排班重合，请重新选择");
            //            }
            //            else
            //            {
            //                //self.checkUserUse(false);
            //                //console.log("该排班的时间与已有排班不重合");
            //            }
            //        }
            //        else if (time1 > time3)
            //        {
            //            if (time1 <= time4)
            //            {
            //                throw new Exception("该排班的时间与已有排班重合，请重新选择");
            //            }
            //            else
            //            {
            //                //self.checkUserUse(false);
            //                //console.log("该排班的时间与已有排班不重合");
            //            }
            //        }
            //        else if (time1 === time3 || time2 === time4)
            //        {
            //            throw new Exception("该排班的时间与已有排班重合，请重新选择");
            //        }
            //    }
            //}
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }
    }
}
