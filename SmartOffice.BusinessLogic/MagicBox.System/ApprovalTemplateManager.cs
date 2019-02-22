using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 审核模板
    /// </summary>
    public class ApprovalTemplateManager : MasterData<IApprovalTemplate>
    {
        //public new WebApiResponse Save(IApprovalTemplate Entity, int currentUserId)
        //{
        //    var parser = new BusinessObjectParser();
        //    try
        //    {
        //        var result = Save<IApprovalTemplate>(parser, Entity);

        //        return result;
        //    }
        //    catch (Exception ex)
        //    {
        //        throw ex;
        //    }
        //}

    }
}
