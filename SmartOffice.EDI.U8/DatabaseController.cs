using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using Newtonsoft.Json;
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
    [AllowAnonymous]
    public class DatabaseController : ApiControllerManager
    {
        [HttpGet]
        [Route("api/Database/list")]
        [AllowAnonymous]
        public string CreateBankAccount()
        {
            try
            {
                var list = new List<object>();
                foreach (ConnectionStringSettings conn in ConfigurationManager.ConnectionStrings)
                {
                    list.Add(new
                    {
                        id = conn.Name,
                        conn = conn.ConnectionString
                    });
                }
                return JsonConvert.SerializeObject(list);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);

            }
        }

    }
}