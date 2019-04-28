using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 报销申请单
    /// </summary>
    [Authorize]
    public class BranchSettingController : ApiControllerManager
    {

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/BranchSetting/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new BranchSettingManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BranchSetting/GetRecords")]
        public WebApiResponse GetBranchSettingList(WebApiRequest request)
        {
            try
            {
                var manager = new BranchSettingManager();
                return manager.GetRecords(request);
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
        [Route("api/BranchSetting/Add")]
        public WebApiResponse Add(BranchSetting Entity)
        {
            try
            {
                var manager = new BranchSettingManager();
                return manager.Save(Entity, CurrentUserId);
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
        [Route("api/BranchSetting/Update")]
        public WebApiResponse Update(BranchSetting Entity)
        {
            try
            {
                var manager = new BranchSettingManager();
                return manager.Update(Entity, CurrentUserId);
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
        [Route("api/BranchSetting/Delete")]
        public WebApiResponse Delete(BranchSetting Entity)
        {
            try
            {
                var manager = new BranchSettingManager();
                return manager.Delete(Entity);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BranchSetting/GetBranchSettings")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new BranchSettingManager();
                return manager.GetRecords(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BranchSetting/GetBranchSettingDetail")]
        public WebApiResponse GetBranchSettingDetail(WebApiRequest request)
        {
            try
            {
                var manager = new BranchSettingManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


    }
}