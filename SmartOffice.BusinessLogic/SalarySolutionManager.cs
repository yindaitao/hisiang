using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 薪酬方案
    /// </summary>
    public class SalarySolutionManager : DocumentData<SalarySolution>
    {
        ///// <summary>
        ///// 添加单据
        ///// 进审批流程
        ///// </summary>
        ///// <param name="diEntity"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse Save(SalarySolution entity, int currentUserId)
        //{
        //    var parser = new BusinessObjectParser();
        //    SaveInApprove(parser, entity, currentUserId);
        //    return new WebApiResponse()
        //    {
        //        RecordCount = 1,
        //        data = entity
        //    };
        //}
    }
}
