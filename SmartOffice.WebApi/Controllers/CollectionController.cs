using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using static SmartOffice.Common;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 付款
    /// </summary>
    [Authorize]
    public class CollectionController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>   
        ///[Zip]
        [HttpPost]
        [Route("api/Collection/GetCollectionList")]
        public WebApiResponse GetCollectionList(WebApiRequest request)
        {
            try
            {
                var manager = new CollectionManager();
                return manager.GetCollectionList(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        [Route("api/Collection/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new CollectionManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 获取当前用户未清的收款余额
        /// </summary>
        /// <param name="collection"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Collection/GetCollectBalance")]
        public WebApiResponse GetCollectBalance(PePreobj collection)
        {
            try
            {
                var manager = new CollectionManager();
                return manager.GetCollectBalance(collection.InvCompanyId);

            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取当前用户未清的收款数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="Creator"></param>
        /// <returns></returns>   
        ///[Zip]
        [HttpPost]
        [Route("api/Collection/GetOpenCollectList")]
        public WebApiResponse GetOpenCollectList(WebApiRequest request)
        {
            try
            {
                var manager = new CollectionManager();
                return manager.GetOpenCollectList(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Collection/Save")]
        public WebApiResponse Save(Collection Entity)
        {
            try
            {
                var manager = new CollectionManager();
                if (Entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    return manager.Save(Entity, CurrentUserId, emSaveMethod.Canceled);//作废处理
                }
                if (Entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.No && Entity.Closed == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && Entity.DocStatus == MagicBox.Core.Data.Enumerator.emDocStatus.Close)
                {
                    return manager.Save(Entity, CurrentUserId, emSaveMethod.Finish);//完结处理
                }
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


    }
}