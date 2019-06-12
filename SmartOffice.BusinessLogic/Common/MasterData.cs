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
            catch (Exception ex)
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

            SaveApprove(parser, diEntity, currentUserId);

            return new WebApiResponse
            {
                RecordCount = 1,
                data = diEntity
            };
        }

    }
}
