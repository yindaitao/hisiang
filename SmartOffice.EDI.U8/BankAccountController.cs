using MagicBox.Common.WebApi;
using MagicBox.Log;
using MagicBox.WebApi;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.EDI.U8
{
    /// <summary>
    /// 银行信息
    /// </summary>
    [AllowAnonymous]
    public class BankAccountController : ApiControllerManager
    {
        [AllowAnonymous]
        [HttpPost]
        [Route("api/BankAccount/CreateBankAccount")]
        public WebApiResponse CreateBankAccount(BankAccount bankAccount)
        {
            try
            {

                Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(bankAccount).ToString());
                var cur = String.Empty;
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
                var conn = ConfigurationManager.ConnectionStrings[bankAccount.InvCompanyId].ConnectionString;
                var db = MagicBox.Database.DatabaseFactory.CreateDatabase(conn);

                var sql = string.Empty;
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
                    //恺韦翔记账公司单独给年份赋值
                    if (bankAccount.InvCompanyId == "39"|| bankAccount.InvCompanyId == "127") {
                        sql += $@"insert into rp_bankrecp(ddate,ccode,csettle,cn_id,bd_c,mmoney,iflag,ibegin,bdelete,mbalance,cexch_name,iyear) 
                      values('{line.BusinessDate.Value:yyyy-MM-dd}', '{ MagicBox.Common.ConvertEx.GetEnumValue(bankAccount.AccountCode)}', Null, '{line.SerialNum}', {bd_c}, {mmoney}, Null, 2, 0, 0, {(String.IsNullOrEmpty(cur) ? "Null" : cur)},{DateTime.Now.Year})" + "\r\n";

                    }
                    else { 
                    sql += $@"insert into rp_bankrecp(ddate,ccode,csettle,cn_id,bd_c,mmoney,iflag,ibegin,bdelete,mbalance,cexch_name) 
                      values('{line.BusinessDate.Value:yyyy-MM-dd}', '{ MagicBox.Common.ConvertEx.GetEnumValue(bankAccount.AccountCode)}', Null, '{line.SerialNum}', {bd_c}, {mmoney}, Null, 2, 0, 0, {(String.IsNullOrEmpty(cur) ? "Null" : cur)})" + "\r\n";
                    }
                }
                Logger.Writer(sql);
                try
                {
                    var result = db.ExecuteNonQuery(sql);
                    Logger.Writer(result.ToString());
                    return new WebApiResponse
                    {
                        RecordCount = 1,
                        data = result.ToString()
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

    }
}