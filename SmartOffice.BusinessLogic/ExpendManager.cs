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
    /// 支出单
    /// </summary>
    public class ExpendManager : DocumentData<Expend>
    {
        ///// <summary>
        ///// 
        ///// </summary>
        ///// <param name="uiEntities"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse SaveEntity(Expend diEntity, int currentUserId)
        //{
        //    var parser = new BusinessObjectParser();
        //    //var diEntity = Adapter.UIModeltoDIModel<UI, DI>(parser, uiEntity, currentUserId, UIToDI);
        //    //var cri = new Criteria();
        //    //var result = new BusinessObjectParser().Search<IExpendLine>(cri);
        //    //var startNum = result.BusinessObjects.Count;
        //    //foreach (var item in diEntity.ExpendLines)
        //    //{
        //    //    item.LineNum = ++startNum;
        //    //}

        //    SaveApprove(parser, diEntity, currentUserId);

        //    //DI model 转 UI model
        //    //uiEntity = Adapter.DIModeltoUIModel<UI, DI>(diEntity, DIToUI, parser);
        //    return new WebApiResponse
        //    {
        //        RecordCount = 1,
        //        data = diEntity
        //    };
        //}
    }
}
