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
    /// 考勤表
    /// </summary>
    [Authorize]
    public class AttendanceRecordController : ApiControllerManager
    {

        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        [Route("api/AttendanceRecord/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new AttendanceRecordManager();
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
        [HttpPost]
        [Route("api/AttendanceRecord/GetRecords")]
        public WebApiResponse GetAttendanceRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.GetAttendanceRecordList(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 生成考勤表
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/CreateAttendanceRecord")]
        public WebApiResponse CreateAttendanceRecord(AttendanceRecord Entity)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.CreateAttendanceRecord(Entity.ARDate, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 存档
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/CloseDocStatus")]
        public WebApiResponse CloseDocStatus(AttendanceRecord Entity)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.CloseDocStatus(Entity.ARDate, CurrentUserId);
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
        [HttpPost]
        [Route("api/AttendanceRecord/Save")]
        public WebApiResponse Save(AttendanceRecord Entity)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}