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
        /// 保存业务对象
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveInApprove(IDI diEntity, int currentUserId)
        {
            var parser = new BusinessObjectParser();

            SaveInApprove(parser, diEntity, currentUserId);

            return new WebApiResponse
            {
                RecordCount = 1,
                data = diEntity
            };
        }

    }
}
