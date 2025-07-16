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
using System.IO;
using System.Linq;
using MagicBox.Log;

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
        public async Task<WebApiResponse> ImportEXCEL()
        {
            #region check
            // Check if the request contains multipart/form-data.
            if (Request.Content.IsMimeMultipartContent() == false)
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }
            #endregion

            //文件存放的地址
            var myfp = UploadController.GetFilePath();
            var provider = new MyStreamProvider(myfp.filePath);
            try
            {
                // Read the form data and return an async task.
                await Request.Content.ReadAsMultipartAsync(provider);

                BankAccount bankAccount = null;
                var bankEntityJSONString = string.Empty;

                // Show all the key-value pairs.
                // 显示所有“键-值”对
                foreach (var key in provider.FormData.AllKeys)
                {
                    if (key == "bankEntity")
                    {
                        bankEntityJSONString = provider.FormData.GetValues(key).FirstOrDefault();
                    }
                }
                if (string.IsNullOrEmpty(bankEntityJSONString) == false)
                {
                    bankAccount = Newtonsoft.Json.JsonConvert.DeserializeObject<BankAccount>(bankEntityJSONString);
                }

                var file = new MyMultipartFileData(provider.FileData[0].Headers, provider.FileData[0].LocalFileName);

                string fileName = UploadController.urlconvertor(file.LocalFileName);

                var manager = new BankAccountManager();
                
                var result = manager.ParserExcelData(file.LocalFileName, bankAccount);
                return new WebApiResponse()
                {
                    RecordCount = 1,
                    data = result
                };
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

        [Route("api/BankAccount/CreateBankAccount")]
        public WebApiResponse CreateBankAccount(BankAccount bankAccount)
        {
            try
            {

                var cur = "";
                if (bankAccount.InvCompanyId == "114")
                {
                    if (bankAccount.Currency == "USD")
                    {
                        cur = "'美圆'";
                    }
                    if (bankAccount.Currency == "EUR")
                    {
                        cur = "'欧元'";
                    }
                }
                //var conn = ConfigurationManager.ConnectionStrings[bankAccount.InvCompanyId].ConnectionString;
                //var db = MagicBox.Database.DatabaseFactory.CreateDatabase(conn);

                var sql = "";
                foreach (var line in bankAccount.BankAccountLines)
                {
                    int bd_c = -1;
                    decimal? mmoney = null;
                    if (line.Debit == 0)
                    {
                        // "借";//方向            填写“借”或“贷”	
                        bd_c = 1;
                        mmoney = line.Credit;
                    }
                    else
                    {
                        bd_c = 0;
                        mmoney = line.Debit;
                    }
                    sql += $@"insert into rp_bankrecp(ddate,ccode,csettle,cn_id,bd_c,mmoney,iflag,ibegin,bdelete,mbalance,cexch_name) 
                      values('{line.BusinessDate.Value:yyyy-MM-dd}', '{ bankAccount.AccountCode}', Null, '{line.SerialNum}', {bd_c}, {mmoney}, Null, 2, 0, 0, {(String.IsNullOrEmpty(cur)? "Null":cur)})" + "\r\n";

                }
                Logger.Writer(sql);
                try
                {
                    return new WebApiResponse
                    {
                        RecordCount = 1,
                        data = 1
                    };
                }
                catch (Exception ex)
                {
                    return new WebApiResponse
                    {
                        RecordCount = 0,
                        data = ex.Message
                    };
                }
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