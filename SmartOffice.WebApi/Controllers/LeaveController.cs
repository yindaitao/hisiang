using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using MagicBox.WebApi;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers
{
    /// <summary>
    /// 请假
    /// </summary>
    public class LeaveController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Leave/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new LeaveManager();
                return manager.APIController(request, CurrentUserId, "Leave", "CreatorId", "UserId");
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
        [Route("api/Leave/Save")]
        [HttpPost]
        public WebApiResponse Save(Leave Entity)
        {
            try
            {
                var manager = new LeaveManager();
                //请假添加前验证
                #region 请假添加前验证
                if (Entity.UIStatus == Enumerator.emUIStatus.New)
                {
                    var response = manager.ValidateBeforeSave(Entity, CurrentUserId);
                    if (response.RecordCount <= 0)
                    {
                        return response;
                    }
                }
                #endregion

                return manager.Save(Entity, CurrentUserId);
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
        ///[Zip]
        [HttpGet]
        [Route("api/Leave/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new LeaveManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 计算时间差
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Leave/CalcDateDiffByStartEndDateTime")]
        public WebApiResponse CalcDateDiffByStartEndDateTime(DateDiffParam Entity)
        {
            try
            {
                var manager = new LeaveManager();
                return manager.CalcDateDiffByStartEndDateTime(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}