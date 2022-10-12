using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using System.Threading.Tasks;
using System.Net.Http;
using System.Net;
using System.Configuration;
using System.Web;
using MagicBox.Controllers;
using System.IO;
using MagicBox.BusinessLogic;
using SmartOffice.Models;
using SmartOffice.BusinessLogic;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 考勤表
    /// </summary>
    [Authorize]
    public class AttendanceRecordController : ApiControllerManager
    {
        /// <summary>
        /// 考勤表导入
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/PostFileCheckUserInfo")]
        public async Task<WebApiResponse> PostFileCheckUserInfo()
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion
            //文件存放的地址
            string filePath = ConfigurationManager.AppSettings["files"].ToString();
            filePath = HttpContext.Current.Request.PhysicalApplicationPath + filePath;
            var provider = new MyStreamProvider(filePath);
            try
            {
                // Read the form data and return an async task.
                await Request.Content.ReadAsMultipartAsync(provider);

                var uploadFiles = new List<uploadFile>();

                // This illustrates how to get the file names for uploaded files.
                for (int i = 0; i < provider.FileData.Count; i++)
                {
                    var file = new MyMultipartFileData(provider.FileData[i].Headers, provider.FileData[i].LocalFileName);
                    string fileName = file.LocalFileName;

                    var fileInfo = new FileInfo(file.LocalFileName);
                    var varPath = urlconvertor(fileInfo.FullName);
                    uploadFiles.Add(new uploadFile
                    {
                        filePath = varPath,//fileInfo.FullName,
                        fileSize = fileInfo.Length,
                        rawFileName = file.OldFileName,
                        newFileName = fileInfo.Name
                    });
                    var manager = new AttendanceRecordManager();
                    var list = manager.ParserExcelData(fileInfo.FullName, CurrentUserId);// new List<AttendanceRecord>();// manager.GetFullUserInfo(fileInfo.FullName);
                    return new WebApiResponse()
                    {
                        RecordCount = 1,
                        data = list
                    };

                }
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = null
                };
            }
            catch (Exception e)
            {
                //throw new MyHttpException(e);
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = e.Message
                };
            }
        }

        /// <summary>
        /// 考勤表导入 亚飞特
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/PostFileCheckUserInfo_Yafit")]
        public async Task<WebApiResponse> PostFileCheckUserInfo_Yafit(string month)
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion
            //文件存放的地址
            string filePath = ConfigurationManager.AppSettings["files"].ToString();
            filePath = HttpContext.Current.Request.PhysicalApplicationPath + filePath;
            var provider = new MyStreamProvider(filePath);
            try
            {
                // Read the form data and return an async task.
                await Request.Content.ReadAsMultipartAsync(provider);

                var uploadFiles = new List<uploadFile>();

                // This illustrates how to get the file names for uploaded files.
                for (int i = 0; i < provider.FileData.Count; i++)
                {
                    var file = new MyMultipartFileData(provider.FileData[i].Headers, provider.FileData[i].LocalFileName);
                    string fileName = file.LocalFileName;

                    var fileInfo = new FileInfo(file.LocalFileName);
                    var varPath = urlconvertor(fileInfo.FullName);
                    uploadFiles.Add(new uploadFile
                    {
                        filePath = varPath,//fileInfo.FullName,
                        fileSize = fileInfo.Length,
                        rawFileName = file.OldFileName,
                        newFileName = fileInfo.Name
                    });
                    var manager = new AttendanceRecordManager();
                    var list = manager.ParserExcelData_Yafit(fileInfo.FullName, CurrentUserId, month, null, 4);// new List<AttendanceRecord>();// manager.GetFullUserInfo(fileInfo.FullName);
                    return new WebApiResponse()
                    {
                        RecordCount = 1,
                        data = list
                    };

                }
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = null
                };
            }
            catch (Exception e)
            {
                //throw new MyHttpException(e);
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = e.Message
                };
            }
        }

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
        /// 获取批量导入模板下载地址
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/GetImportTemplatePath")]
        public string GetImportTemplatePath()
        {
            try
            {
                return Request.RequestUri.Scheme + "://" + Request.RequestUri.Host + ":" + Request.RequestUri.Port + "/template/考勤表模板.xlsx";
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
        [Route("api/AttendanceRecord/GetRecordsArr")]
        public WebApiResponse GetRecordsArr(WebApiRequest request)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.GetRecords(request);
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
                return manager.APIController(request, CurrentUserId, "AttendanceRecord", "UserId", "UserId");// GetAttendanceRecordList(request, CurrentUserId);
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
                return manager.CreateAttendanceRecord(Entity.ARDate, CurrentUserId, BranchId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 生成空（可维护）考勤表
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/CreateNullAttendanceRecord")]
        public WebApiResponse CreateNullAttendanceRecord(AttendanceRecord Entity)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.CreateNullAttendanceRecord(Entity, CurrentUserId);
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
        [Route("api/AttendanceRecord/AttendanceRecordCloseDocStatus")]
        public WebApiResponse AttendanceRecordCloseDocStatus(AttendanceRecord Entity)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.AttendanceRecordCloseDocStatus(Entity.ARDate, BranchId, CurrentUserId);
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

        /// <summary>
        /// 保存Entity
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/SaveEntity")]
        public WebApiResponse SaveEntity(AttendanceRecord Entity)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.SaveEntity(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 批量删除
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/AttendanceRecordDeleteByMonth")]
        public WebApiResponse AttendanceRecordDeleteByMonth(AttendanceRecord Entity)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.AttendanceRecordDeleteByMonth(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存数组
        /// </summary>
        /// <param name="EntityList">实体集合</param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/SaveList")]
        public WebApiResponse SaveList(IList<AttendanceRecord> EntityList)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.SaveList(EntityList, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 发送用户确认
        /// </summary>
        /// <param name="EntityList">发送用户确认</param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/SendToUserConfirm")]
        public WebApiResponse SendToUserConfirm(WebApiRequest request)
        {
            try
            {
                var manager = new AttendanceRecordManager();
                return manager.SendToUserConfirm(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 小程序获取当前用户选择月份的考勤汇总(计算)
        /// </summary>
        /// <param name="Entity">考勤实体</param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/GetAttendanceRecordsBySelectMonth")]
        public WebApiResponse GetAttendanceRecordsBySelectMonth(AttendanceRecord Entity)
        {
            var manager = new AttendanceRecordManager();
            return manager.GetAttendanceRecordsBySelectMonth(Entity, CurrentUserId);
        }


        /// <summary>
        /// 获取考勤汇总明细
        /// </summary>
        /// <param name="Entity">参数实体</param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/GetUserAttendanceRecordDetailBySdateEdate")]
        public WebApiResponse GetUserAttendanceRecordDetailBySdateEdate(RequestParam4AttendanceRecordDetail Entity)
        {
            var manager = new AttendanceRecordManager();
            return manager.GetUserAttendanceRecordDetailBySdateEdate(Entity, CurrentUserId);
        }

        /// <summary>
        /// 获取考勤汇总明细（当前月）
        /// </summary>
        /// <param name="Entity">参数实体</param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/AttendanceRecord/GetUserAttendanceRecordDetailBySdateEdateCurrMonth")]
        public WebApiResponse GetUserAttendanceRecordDetailBySdateEdateCurrMonth(RequestParam4AttendanceRecordDetail Entity)
        {
            var manager = new AttendanceRecordManager();
            return manager.GetUserAttendanceRecordDetailBySdateEdateCurrMonth(Entity, CurrentUserId);
        }


        #region MyRegion
        private string urlconvertor(string imagesurl1)
        {
            string tmpRootDir = HttpContext.Current.Server.MapPath(System.Web.HttpContext.Current.Request.ApplicationPath.ToString());//获取程序根目录
            string imagesurl2 = imagesurl1.Replace(tmpRootDir, ""); //转换成相对路径
            imagesurl2 = imagesurl2.Replace(@"\", @"/");
            return imagesurl2;
        }
        #endregion
    }
}