using MagicBox;
using System;
using System.Collections.Generic;
using System.Linq;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 主数据对象的抽象类
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public abstract class MasterData<IDI> : ObjectData<IDI>
        where IDI : IBusinessObjectBase
    {

        //public event ApproveObject<IDI> ApproveObjectEvent;

        ///// <summary>
        ///// 
        ///// </summary>
        ///// <param name="CurrentUserId"></param>
        ///// <param name="uiObject"></param>
        ///// <param name="PropertyName"></param>
        ///// <param name="parser"></param>
        ///// <returns></returns>
        //public override object UIToDI(int CurrentUserId, object uiObject, string PropertyName, BusinessObjectParser parser)
        //{
        //    return Common.UIToDI(CurrentUserId, uiObject, PropertyName, parser);
        //}

        ///// <summary>
        ///// 
        ///// </summary>
        ///// <param name="diObject"></param>
        ///// <param name="PropertyName"></param>
        ///// <param name="parser"></param>
        ///// <returns></returns>
        //public override object DIToUI(object diObject, string PropertyName, BusinessObjectParser parser)
        //{
        //    return Common.DIToUI(diObject, PropertyName, parser);
        //}

        /// <summary>
        /// 
        /// </summary>
        /// <param name="request"></param>
        /// <param name="DIToUI"></param>
        /// <returns></returns>
        public override WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                return base.GetRecords(request);
            }
            catch ( Exception ex)
            {

                throw ex;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="uiEntities"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IDI diEntity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            //var diEntity = Adapter.UIModeltoDIModel<UI, DI>(parser, uiEntity, currentUserId, UIToDI);

            SaveApprove(parser, diEntity, currentUserId);

            //DI model 转 UI model
            //uiEntity = Adapter.DIModeltoUIModel<UI, DI>(diEntity, DIToUI, parser);
            return new WebApiResponse
            {
                RecordCount = 1,
                data = diEntity
            };
        }

    }
}
