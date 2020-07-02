using SmartOffice.BusinessLogic;
using SmartOffice.Models;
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
using static MagicBox.Controllers.UploadController;
using System.IO;
using MagicBox.BusinessLogic;


namespace SmartOffice.Controllers
{
    /// <summary>
    /// 银行信息
    /// </summary>
    [Authorize]
    public class BankAccountController : ApiControllerManager
    {
        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/BankAccount/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new BankAccountManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// EXCEL导入保存
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/BankAccount/ImportEXCEL")]
        public async Task<WebApiResponse> ImportEXCEL(BankAccount bankAccount)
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
                    var manager = new BankAccountManager();
                    var list = manager.ParserExcelData(fileInfo.FullName, CurrentUserId, bankAccount);// new List<AttendanceRecord>();// manager.GetFullUserInfo(fileInfo.FullName);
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
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BankAccount/GetRecords")]
        public WebApiResponse GetRecordList(WebApiRequest request)
        {
            try
            {
                var manager = new BankManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 保存(先保存主单，再解析EXCEL，保存EXCEL内容)
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/BankAccount/Save")]
        public WebApiResponse Save(BankAccount bankAccount)
        {
            try
            {
                var manager = new BankAccountManager();
                return manager.Save(bankAccount, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
               
            }
        }

    }
}